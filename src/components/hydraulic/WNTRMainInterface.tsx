import { useTranslation } from 'react-i18next'
import { logger } from '@/utils/logger'
import React, { useState, useCallback, useEffect, useMemo } from 'react';
import { useClarity } from '@/components/ClarityProvider';
import { useProjectStore } from '@/stores/projectStore';
import { useAppStore } from '@/stores/appStore';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { WNTRAdvancedMapViewer } from './WNTRAdvancedMapViewer';
import { ProjectDashboard } from './ProjectDashboard';
import { HistorialRed } from './HistorialRed';
import { InstantaneasProyecto } from './InstantaneasProyecto';
import { PanelEnergia } from './PanelEnergia';
import { Project, NetworkAsset, CalculationAsset } from '../../types/project';
import { hydraulicService } from '@/services/hydraulic/hydraulicService';
import { importarRed } from '@/services/hydraulic/importarRed';
import { enUnidadDePresentacion } from '@/services/network/unidades';
import { tipoNudo } from '@/services/network/capas';
import { SelectorVentana } from './VentanaSimulacion';
import {
  horasDelFichero, resolverHoras, formatearHoras,
  VENTANA_POR_DEFECTO, type Ventana
} from '@/services/network/ventanaSimulacion';
import {
  FileUp, Play, Network, History, Camera,
  RefreshCw, AlertCircle,
  Activity, Database,
  Target, FolderOpen, ChevronDown,
  Scissors, Zap, ShieldAlert, AlertTriangle, Download, Clock
} from 'lucide-react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { nombreDescarga } from '@/utils/nombreArchivo'
import { aRomano, marcasRomanas } from '@/utils/escalaMercalli'
import { AvisoDescargo } from '@/components/descargo/AvisoDescargo'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

interface WNTRMainInterfaceProps {
  projectId?: string;
  networkData?: NetworkData | null;
  simulationResults?: any;
  onDataLoaded?: (data: NetworkData) => void;
  onSimulationCompleted?: (results: any) => void;
  onAnalysisComplete?: (results: any) => void;
  onSimulationComplete?: (results: any) => void;
  /**
   * 'proyectos' es la raíz de la navegación y enseña siempre la lista de
   * proyectos; 'red' es la vista de trabajo sobre el proyecto activo (#35).
   * Antes las dos entradas del menú mostraban exactamente lo mismo, así que con
   * un proyecto abierto no había forma de volver a la lista para cambiarlo.
   */
  modo?: 'red' | 'proyectos';
}

interface NetworkData {
  name: string;
  summary: {
    junctions: number;
    tanks: number;
    reservoirs: number;
    pipes: number;
    pumps: number;
    valves: number;
  };
  nodes: any[];
  links: any[];
  options: any;
  coordinate_system?: any;
}

interface AnalysisResults {
  topology?: any;
  criticality?: any;
  resilience?: any;
}

interface SimulationResults {
  success: boolean;
  error?: string;
  data: {
    status: string;
    execution_time: number;
    summary: Record<string, any>;
    node_results: any;
    link_results: any;
    timestamps: number[];
    stats?: any;
    error?: string;
  }
}


/** Las rutinas de resiliencia lanzan una simulación WNTR completa: en una red de
 *  ~90 nudos rondan el minuto, y sin avisar parece que la aplicación se colgó. */
const AvisoDuracion: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <p className="text-[11px] text-muted-foreground flex items-start gap-1.5">
    <Clock className="h-3 w-3 mt-px shrink-0" />
    <span>{children}</span>
  </p>
);

/**
 * Ningún parámetro del escenario de denegación de servicio admite un valor
 * negativo (#77): una duración de -4 h, un módulo de demanda negativo o una
 * presión de servicio bajo cero no describen nada que el motor pueda simular. El
 * campo los rechaza aquí, que es donde se escriben, en vez de dejar que el error
 * suba desde Python cuando ya se ha esperado a la simulación.
 */
const sinNegativos = (valor: string): number => Math.max(0, Number(valor) || 0);

/**
 * Lo mismo, al enseñar. No sobra por hacerse ya en el motor: los resultados de
 * las simulaciones anteriores están guardados con las cifras de entonces, y el
 * historial los vuelve a pintar tal cual.
 */
const impacto = (valor: number | undefined | null): number => Math.max(0, valor ?? 0);

/**
 * Un color por clase de suelo, y siempre el mismo (#94).
 *
 * El color sigue a la clase, no a la selección: cambiar el selector mueve qué
 * curva va en grueso, no de qué color es cada una. El naranja se queda en
 * «firme», que es el que llevaba la curva única antes de superponerlas.
 */
const COLOR_SUELO: Record<string, string> = {
  rock: 'rgb(57, 135, 229)',
  stiff_soil: 'rgb(234, 88, 12)',
  soft_soil: 'rgb(25, 158, 112)',
};

const SUELO_CORTO: Record<string, string> = {
  rock: 'soilRockShort',
  stiff_soil: 'soilStiffShort',
  soft_soil: 'soilSoftShort',
};

export const WNTRMainInterface: React.FC<WNTRMainInterfaceProps> = ({
  projectId: _projectId,
  onAnalysisComplete,
  onSimulationComplete,
  modo = 'red'
}) => {
  const { t } = useTranslation();
  // Clarity tracking
  const { trackEvent, isReady: clarityReady } = useClarity();

  // PROJECT MANAGEMENT STATE
  //
  // The project catalog (id/name/description/chatCount) is backed by the real
  // HydraulicProject table via hydraulicService — the same catalog Chat's
  // "Select a project" reads — so a project created in "Mis Proyectos" shows
  // up in Chat and vice versa, and the CHATS counter reflects real
  // conversations instead of always reading 0 (issue #17).
  //
  // `networks`/`calculations` remain a lightweight session overlay persisted
  // to localStorage per project id — loading a .inp file or running a
  // simulation while a project is open doesn't yet write into the dedicated
  // HydraulicNetwork/HydraulicCalculation tables (that's a separate, larger
  // feature — see network-repo IPC channels), so this keeps existing
  // behavior working without regressing it.
  const [projects, setProjects] = useState<Project[]>([]);
  const [cargandoProyectos, setCargandoProyectos] = useState(true);
  // El proyecto activo vive en useProjectStore (issue #31): así el chat, el
  // Wisdom Center y esta vista comparten contexto, y sobrevive a desmontar la
  // vista o a cerrar la aplicación. Aquí sólo se guarda el id; el view-model se
  // deriva más abajo del catálogo y del overlay.
  const activeProjectId = useProjectStore(s => s.currentProjectId);
  const selectProjectGlobal = useProjectStore(s => s.selectProject);
  const setCurrentView = useAppStore(s => s.setCurrentView);
  const clearProjectGlobal = useProjectStore(s => s.clearProject);
  // Lazy-initialized from localStorage so there's no load/save race on mount
  // (a load-then-save effect pair would briefly overwrite storage with the
  // initial empty state before the async load's setState landed).
  // Las redes del proyecto activo salen de HydraulicNetwork. Antes vivian en la
  // clave wntr_project_assets de localStorage, invisibles para el resto de la
  // aplicacion y perdidas al cambiar de equipo (#31).
  const [activeNetworks, setActiveNetworks] = useState<NetworkAsset[]>([]);
  const storeCalculations = useProjectStore(s => s.currentProject?.calculations);

  const toViewModel = useCallback((p: any): Project => {
    return {
      id: p.id,
      name: p.name,
      description: p.description,
      createdAt: p.createdAt ? new Date(p.createdAt).toISOString() : new Date().toISOString(),
      lastModified: p.updatedAt ? new Date(p.updatedAt).toISOString() : new Date().toISOString(),
      networks: [],
      calculations: [],
      networkCount: p.networkCount ?? 0,
      calculationCount: p.calculationCount ?? 0,
      chatCount: p.chatCount ?? 0
    };
  }, []);

  // Derivado, no duplicado: el catálogo aporta la identidad y el overlay las
  // redes y cálculos. Antes se mantenía una copia en estado local que había que
  // sincronizar a mano en cada cambio del overlay, y esa copia se perdía al
  // desmontar la vista.
  const currentProject = useMemo<Project | null>(() => {
    if (!activeProjectId) return null;
    const base = projects.find(p => p.id === activeProjectId);
    if (!base) return null;
    const calculations: CalculationAsset[] = (storeCalculations ?? []).map((c: any) => ({
      id: c.id,
      name: c.name,
      date: c.createdAt ? new Date(c.createdAt).toISOString() : new Date().toISOString(),
      status: 'completed',
      networkId: '',
      results: c.results
    }));
    return { ...base, networks: activeNetworks, calculations };
  }, [activeProjectId, projects, activeNetworks, storeCalculations]);

  const refreshCurrentProject = useCallback(() => {
    if (activeProjectId) selectProjectGlobal(activeProjectId);
  }, [activeProjectId, selectProjectGlobal]);

  const refreshActiveNetworks = useCallback(async () => {
    if (!activeProjectId) { setActiveNetworks([]); return; }
    try {
      const res = await window.electronAPI.networkRepository.getProjectNetworks(activeProjectId);
      if (!res?.success) { logger.error('No se pudieron leer las redes del proyecto:', res?.error); return; }
      const mapear = (n: any): NetworkAsset => ({
        id: n.id,
        name: n.name,
        uploadDate: n.createdAt ? new Date(n.createdAt).toISOString() : new Date().toISOString(),
        nodeCount: (n.summary?.junctions ?? 0) + (n.summary?.tanks ?? 0) + (n.summary?.reservoirs ?? 0),
        linkCount: n.summary?.pipes ?? 0,
        // Sin `data`: se pide al abrirla, para no traer todas las redes a memoria.
        incomplete: n.hasFileContent === false,
        parentId: n.parentId,
        scenarioLabel: n.scenarioLabel
      });

      // Cada escenario justo debajo de su madre: si no, la sangria de la lista no
      // significaria nada porque el orden viene por fecha de modificacion.
      const todas = (res.data ?? []).map(mapear);
      const madres = todas.filter((n: NetworkAsset) => !n.parentId);
      const ordenadas = madres.flatMap((m: NetworkAsset) => [
        m,
        ...todas.filter((n: NetworkAsset) => n.parentId === m.id)
      ]);
      // Un escenario cuya madre se borro queda como raiz: no debe desaparecer.
      const huerfanos = todas.filter(
        (n: NetworkAsset) => n.parentId && !madres.some((m: NetworkAsset) => m.id === n.parentId)
      );
      setActiveNetworks([...ordenadas, ...huerfanos]);
    } catch (e) {
      logger.error('Error leyendo las redes del proyecto:', e);
    }
  }, [activeProjectId]);

  useEffect(() => { refreshActiveNetworks(); }, [refreshActiveNetworks]);

  const refreshProjects = useCallback(async () => {
    setCargandoProyectos(true);
    try {
      const list = await hydraulicService.listProjects();
      setProjects(list.map(toViewModel));
    } catch (e) {
      logger.error('Failed to load projects:', e);
    } finally {
      setCargandoProyectos(false);
    }
  }, [toViewModel]);

  // Load the project catalog from the DB on mount.
  useEffect(() => {
    refreshProjects();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Project Management Functions
  const handleCreateProject = useCallback(async (name: string, description: string) => {
    try {
      const created = await hydraulicService.createProject({
        name,
        description,
        type: 'analysis' as any,
        location: { country: '', region: '' }
      });
      const newProject = toViewModel(created);
      setProjects(prev => [newProject, ...prev]);
      await selectProjectGlobal(created.id);
      // Devuelve el proyecto porque la importación de una red lo necesita para
      // guardarla dentro sin esperar a que el store se propague.
      return newProject;
    } catch (e) {
      logger.error('Failed to create project:', e);
      return null;
    }
  }, [toViewModel, selectProjectGlobal]);

  const handleProjectCreated = useCallback(async (created?: { id?: string }) => {
    if (!created?.id) return;
    setProjects(prev => [toViewModel(created), ...prev]);
    await selectProjectGlobal(created.id);
  }, [toViewModel, selectProjectGlobal]);

  /**
   * Importar un .inp desde la raíz de proyectos (#77). El qué está en
   * `importarRed`, que es donde puede probarse; aquí sólo se le pasan los tres
   * efectos y se coloca el resultado: la red delante y el visor abierto.
   */
  const handleImportNetwork = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const r = await importarRed<NetworkData>({
        elegirFichero: () => window.electronAPI.wntr.loadINPFile(),
        crearProyecto: handleCreateProject,
        guardarRed: datos => window.electronAPI.networkRepository.save(datos),
      });

      if (r.estado === 'cancelado') return;
      if (r.estado === 'error') {
        setError(r.mensaje);
        return;
      }
      if (r.avisoAlGuardar) logger.warn('No se guardó la red importada en el proyecto:', r.avisoAlGuardar);

      setNetworkData(r.red);
      setLoadedNetworkPath(r.filePath ?? null);
      await refreshActiveNetworks();
      await refreshProjects();
      setCurrentView('wntr');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo importar la red');
    } finally {
      setIsLoading(false);
    }
  }, [handleCreateProject, refreshActiveNetworks, refreshProjects, setCurrentView]);

  const handleSelectProject = useCallback((project: Project) => {
    selectProjectGlobal(project.id);
  }, [selectProjectGlobal]);

  /**
   * «Abrir» entra en el proyecto; pinchar la tarjeta sólo lo activa (#35). Se
   * espera a que el proyecto esté cargado antes de navegar: la vista de red
   * exige proyecto activo, y entrar antes de tiempo la dejaría bloqueada por su
   * propia precondición (#33).
   */
  const handleOpenProject = useCallback(async (project: Project) => {
    const listo = await selectProjectGlobal(project.id);
    if (listo) setCurrentView('wntr');
  }, [selectProjectGlobal, setCurrentView]);

  const handleDeleteProject = useCallback(async (projectId: string) => {
    try {
      await hydraulicService.deleteProject(projectId);
      // Las redes y calculos del proyecto los borra la cascada de la base de
      // datos (onDelete: Cascade), ya no hay que limpiar nada en local.
      setProjects(prev => prev.filter(p => p.id !== projectId));
      if (activeProjectId === projectId) {
        clearProjectGlobal();
      }
    } catch (e) {
      logger.error('Failed to delete project:', e);
    }
  }, [activeProjectId, clearProjectGlobal]);

  const handleSaveNetworkToProject = useCallback(async (data: NetworkData, filePath?: string) => {
    if (!activeProjectId) return;
    try {
      // El proceso principal lee el .inp de `filePath`: el renderer no tiene
      // acceso a disco, y el contenido hace falta para poder simular mas tarde
      // aunque el usuario mueva el fichero original.
      const res = await window.electronAPI.networkRepository.save({
        projectId: activeProjectId,
        networkData: data,
        filePath,
        filename: filePath?.split(/[\\/]/).pop() || `${data.name}.inp`
      });
      if (!res?.success) {
        // Guardar dos veces la misma red no es un error que deba interrumpir:
        // el repositorio rechaza nombres duplicados por proyecto.
        logger.warn('No se guardo la red en el proyecto:', res?.error);
        return;
      }
      await refreshActiveNetworks();
      await refreshProjects();
    } catch (e) {
      logger.error('Error guardando la red en el proyecto:', e);
    }
  }, [activeProjectId, refreshActiveNetworks, refreshProjects]);

  const handleSaveCalculationToProject = useCallback((name: string, networkId: string, results: any) => {
    if (!activeProjectId) return;

    const calculation: CalculationAsset = {
      id: `calc_${Date.now()}`,
      name,
      date: new Date().toISOString(),
      status: 'completed',
      networkId,
      results
    };

    window.electronAPI.hydraulic
      .saveCalculation(activeProjectId, {
        type: 'wntr_simulation',
        name: calculation.name,
        inputs: { networkId },
        results,
        formulas: []
      })
      .then((res: any) => {
        if (!res?.success) logger.warn('No se guardo el calculo en el proyecto:', res?.error);
        // Recargar el proyecto trae la lista de calculos al dia, que es de donde
        // la vista los lee ahora.
        else refreshCurrentProject();
      })
      .catch((e: unknown) => logger.error('Error guardando el calculo:', e));

    /**
     * Y además, atado a la versión de la red con la que se corrió (#38). Es lo
     * que hace interpretable un resultado: sin saber sobre qué estado de la red
     * se calculó, un informe de presiones no dice nada. El guardado anterior se
     * mantiene porque `hydraulic_calculations` es el histórico que ya existía y
     * del que la vista lee sus listas.
     */
    if (networkId && networkId !== 'unknown') {
      window.electronAPI.networkVersions
        .recordSimulation({ networkId, tipo: name, parameters: {}, results })
        .then((res: any) => {
          if (!res?.success) logger.warn('No se pudo atar la simulacion a su version:', res?.error);
        })
        .catch((e: unknown) => logger.error('Error registrando la simulacion:', e));
    }
  }, [activeProjectId, refreshCurrentProject]);

  // Core state
  const [networkData, setNetworkData] = useState<NetworkData | null>(null);
  const setRedAbierta = useAppStore(s => s.setRedAbierta);
  // Al salir del visor la red se pierde con su estado, así que deja de estar abierta.
  useEffect(() => {
    setRedAbierta(!!networkData);
    return () => setRedAbierta(false);
  }, [networkData, setRedAbierta]);
  /** Red cuyo historial de versiones se está mirando (#38). */
  const [historialDe, setHistorialDe] = useState<{ id: string; nombre: string } | null>(null);
  /** Instantáneas del proyecto activo (#38). */
  const [verInstantaneas, setVerInstantaneas] = useState(false);

  /**
   * Red guardada que corresponde a lo que se está mostrando. La declaración del
   * sistema de coordenadas se persiste sobre ella (#36); una red recién
   * importada y todavía sin guardar no tiene dónde recordarlo.
   */
  const redGuardadaId = useMemo(
    () => activeNetworks.find(n => n.name === networkData?.name)?.id ?? null,
    [activeNetworks, networkData]
  );

  /**
   * Ruta del .inp que el backend de WNTR tiene cargado. Antes se buscaba la red
   * guardada por nombre para recuperarla, lo que falla con dos redes homonimas o
   * con una red aun sin guardar. Recordar lo que se cargo es directo y no depende
   * del catalogo.
   */
  const [loadedNetworkPath, setLoadedNetworkPath] = useState<string | null>(null);
  const [analysisResults, setAnalysisResults] = useState<AnalysisResults>({});
  // Core state - Updated to hold multiple simulation results
  interface ProjectSimulationResults {
    hydraulic: SimulationResults | null;
    quality: SimulationResults | null;
    scenario: SimulationResults | null;
  }

  const [simulationResults, setSimulationResults] = useState<ProjectSimulationResults>({
    hydraulic: null,
    quality: null,
    scenario: null
  });

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Operation states
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isSimulating, setIsSimulating] = useState(false);
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [simulationProgress, setSimulationProgress] = useState(0);

  // Current active operations
  const [highlightedComponents, setHighlightedComponents] = useState<string[]>([]);
  const [simulationDuration, setSimulationDuration] = useState<number>(24);
  const [simulationTimestep, setSimulationTimestep] = useState<number>(60); // minutes

  /**
   * Qué se sigue en la simulación de calidad. Hasta ahora sólo se pedía la edad
   * del agua, y era lo único que el motor sabía dar; ahora que simula de verdad,
   * el trazador y la sustancia son igual de válidos y hacían falta desde la
   * pantalla (docs/CALIDAD_DEL_AGUA.md).
   */
  const [qualityParameter, setQualityParameter] = useState<'AGE' | 'TRACE' | 'CHEMICAL'>('AGE');
  /** Desde qué fuente se traza. Sin nudo no hay nada que trazar. */
  const [traceNode, setTraceNode] = useState<string>('');
  const [isLeftSidebarCollapsed, setIsLeftSidebarCollapsed] = useState(false);
  // «Simulaciones» en el menú entra en esta vista pidiendo su pestaña (#35).
  const seccionPedida = useAppStore(s => s.seccionRed);
  const [pestana, setPestana] = useState('simulate');
  useEffect(() => {
    if (seccionPedida) setPestana(seccionPedida);
  }, [seccionPedida]);

  // --- Resilience routines (epic #26): skeletonization, service interruption,
  // resilience indicators, fragility curve ---
  const [skeletonizeThresholdMm, setSkeletonizeThresholdMm] = useState<number>(100);
  const [isSkeletonizing, setIsSkeletonizing] = useState(false);
  const [skeletonizePreview, setSkeletonizePreview] = useState<any>(null);
  const [skeletonizeError, setSkeletonizeError] = useState<string | null>(null);

  const [failureComponentIds, setFailureComponentIds] = useState('');
  const [ventanaSimulacion, setVentanaSimulacion] = useState<Ventana>(VENTANA_POR_DEFECTO);
  /** Lo que el .inp declara, que es la ventana por defecto de todo el panel. */
  const horasFicheroH = useMemo(
    () => horasDelFichero(networkData?.options?.time),
    [networkData]
  );
  const failureDurationHours = resolverHoras(ventanaSimulacion, horasFicheroH);
  const [failureStartHours, setFailureStartHours] = useState<number>(0);
  const [failureRestoreHours, setFailureRestoreHours] = useState<string>('');
  const [minPressureThreshold, setMinPressureThreshold] = useState<number>(10);
  const [isSimulatingFailure, setIsSimulatingFailure] = useState(false);
  const [failureResult, setFailureResult] = useState<any>(null);
  const [failureError, setFailureError] = useState<string | null>(null);

  // #32: parámetros de población, entradas de la misma simulación de interrupción
  const [demandModuleLphd, setDemandModuleLphd] = useState<number>(200);
  const [availabilityThreshold, setAvailabilityThreshold] = useState<number>(0.8);
  const [requiredPressure, setRequiredPressure] = useState<number>(20);
  const [personsPerConnection, setPersonsPerConnection] = useState<string>('');

  const [compareWithFailure, setCompareWithFailure] = useState(false);
  const [isCalculatingIndicators, setIsCalculatingIndicators] = useState(false);
  const [resilienceIndicatorsResult, setResilienceIndicatorsResult] = useState<any>(null);
  const [resilienceIndicatorsError, setResilienceIndicatorsError] = useState<string | null>(null);

  const [fragilityMaterial, setFragilityMaterial] = useState('PVC');
  const [fragilityMaxIntensity, setFragilityMaxIntensity] = useState<number>(100);
  // Solo se usa en IMM: por debajo de IV no hay daño en tuberías que leer.
  const [fragilityMinIntensity, setFragilityMinIntensity] = useState<number>(4);
  // Entrada en PGV, PGA (#94) o IMM (#326). ALA está calibrada en PGV; PGA se
  // ofrece porque es lo que dan las normativas de amenaza sísmica, en fracción
  // de g, e IMM porque en muchos países solo hay mapas de intensidad.
  const [fragilityHazard, setFragilityHazard] = useState<'seismic_pgv' | 'seismic_pga' | 'seismic_mmi'>('seismic_pgv');
  const [fragilitySoil, setFragilitySoil] = useState<'rock' | 'stiff_soil' | 'soft_soil'>('stiff_soil');
  // De dónde salen las medianas por material. El Dr. Mora indicó empezar por
  // HAZUS-MH (#94); ambas tablas vienen citadas de su anexo 1.
  const [fragilityModel, setFragilityModel] = useState<'HAZUS_MH' | 'ALA_2001'>('HAZUS_MH');
  /**
   * Coeficientes de tanque y bomba, en PGA (g).
   *
   * Vacíos a propósito y sin valor por defecto: no existe una tabla que
   * podamos citar para estos componentes, y el Dr. Mora pidió justamente que
   * los ponga el usuario avanzado. Cadena vacía = no hay curva.
   */
  const [coefTanqueDS1, setCoefTanqueDS1] = useState('');
  const [coefTanqueDS2, setCoefTanqueDS2] = useState('');
  const [coefBomba, setCoefBomba] = useState('');
  const [coefBeta, setCoefBeta] = useState('0.6');
  const [isGeneratingFragility, setIsGeneratingFragility] = useState(false);
  const [fragilityResult, setFragilityResult] = useState<any>(null);
  // Índice de la intensidad a la que se lee la tabla por diámetros (#94).
  // Arranca en la máxima, que es la lectura que ya daba el resumen de abajo.
  const [fragilityIdx, setFragilityIdx] = useState<number>(0);
  const [fragilityError, setFragilityError] = useState<string | null>(null);

  // Load network file
  const handleLoadNetwork = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);

      // Track file loading start
      if (clarityReady) {
        trackEvent('wntr_file_load_started');
      }

      const result = await window.electronAPI.wntr.loadINPFile();

      if (result.success && result.data) {
        setNetworkData(result.data);
        setLoadedNetworkPath(result.filePath ?? null);

        // Save to current project (include filePath for later re-loading)
        handleSaveNetworkToProject(result.data, result.filePath);

        // Track successful file load
        if (clarityReady) {
          trackEvent('wntr_file_loaded', {
            network_name: result.data.name,
            nodes_count: result.data.summary?.junctions || 0,
            links_count: result.data.summary?.pipes || 0
          });
        }
      } else {
        setError(result.error || 'Failed to load network file');
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to load network file';
      setError(errorMessage);

      // Track file loading error
      if (clarityReady) {
        trackEvent('wntr_file_load_error', {
          error_message: errorMessage
        });
      }
    } finally {
      setIsLoading(false);
    }
  }, [clarityReady, trackEvent, handleSaveNetworkToProject]);

  // Run ALL analyses sequentially
  const handleRunAllAnalyses = useCallback(async () => {
    if (!networkData) {
      setError(t('messages.noNetworkLoaded'));
      return;
    }

    try {
      setIsAnalyzing(true);
      setAnalysisProgress(0);
      setError(null);

      // Se reasegura que el backend tenga cargado el .inp de la red que se ve.
      if (loadedNetworkPath) {
        logger.debug('Loading INP file before analysis:', loadedNetworkPath);
        const loadResult = await window.electronAPI.wntr.loadINPFromPath(loadedNetworkPath);
        if (!loadResult.success) {
          throw new Error(`Failed to load INP file: ${loadResult.error}`);
        }
      }

      // 1. Topology
      setAnalysisProgress(10);
      const topologyRes = await window.electronAPI.wntr.analyzeNetworkTopology({
        network_file: networkData.name,
        include_centrality: true, include_connectivity: true
      });
      setAnalysisResults(prev => ({ ...prev, topology: topologyRes }));
      setAnalysisProgress(40);

      // 2. Criticality
      const criticalityRes = await window.electronAPI.wntr.analyzeComponentCriticality({
        network_file: networkData.name,
        analysis_type: 'comprehensive', include_pipes: true, include_pumps: true, include_nodes: true,
        min_pressure: minPressureThreshold
      });
      setAnalysisResults(prev => ({ ...prev, criticality: criticalityRes }));
      setAnalysisProgress(70);

      // 3. Resilience
      const resilienceRes = await window.electronAPI.wntr.calculateResilienceMetrics({
        network_file: networkData.name,
        include_topological: true, include_hydraulic: true, include_economic: true, include_serviceability: true,
        // El mismo umbral que el panel de indicadores, o las dos pantallas dan
        // niveles de servicio distintos sobre la misma red (#144).
        min_pressure: minPressureThreshold
      });
      setAnalysisResults(prev => ({ ...prev, resilience: resilienceRes }));
      setAnalysisProgress(100);

      if (onAnalysisComplete) {
        onAnalysisComplete({ topology: topologyRes, criticality: criticalityRes, resilience: resilienceRes });
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Analysis failed';
      setError(errorMessage);
    } finally {
      setIsAnalyzing(false);
      // setAnalysisProgress(0); // Leave at 100 for visual confirmation
    }
  }, [networkData, loadedNetworkPath, minPressureThreshold, onAnalysisComplete]);



  // Run ALL simulations sequentially
  /**
   * Desde dónde se puede trazar: embalses y depósitos, que es de donde sale el
   * agua. Trazar desde un nudo de consumo lo admite EPANET pero no responde a
   * ninguna pregunta que alguien se haga sobre una red.
   */
  const fuentesDeTrazado = useMemo(
    () => (networkData?.nodes ?? [])
      .filter(n => tipoNudo(n) === 'reservoir' || tipoNudo(n) === 'tank')
      .map(n => String(n.id)),
    [networkData]
  );
  const fuenteElegida = fuentesDeTrazado.includes(traceNode) ? traceNode : fuentesDeTrazado[0] ?? '';

  const handleRunAllSimulations = useCallback(async () => {
    if (!networkData) return;

    try {
      setIsSimulating(true);
      setSimulationProgress(0);
      setError(null);

      // Reset current results
      setSimulationResults({ hydraulic: null, quality: null, scenario: null });

      // Se reasegura que el backend tenga cargado el .inp de la red que se ve.
      if (loadedNetworkPath) {
        logger.debug('Loading INP file before simulation:', loadedNetworkPath);
        const loadResult = await window.electronAPI.wntr.loadINPFromPath(loadedNetworkPath);
        if (!loadResult.success) {
          throw new Error(`Failed to load INP file: ${loadResult.error}`);
        }
      }

      // 1. Hydraulic
      setSimulationProgress(10);
      const hydraulicRes = await window.electronAPI.wntr.runHydraulicSimulation({
        network_file: networkData.name,
        duration: simulationDuration,      // Python script expects Hours
        timestep: simulationTimestep / 60, // Python script expects Hours (from minutes)
        demand_multiplier: 1.0,
        pattern_start: '00:00:00'
      });
      setSimulationResults(prev => ({ ...prev, hydraulic: hydraulicRes }));
      setSimulationProgress(40);

      // 2. Water Quality
      // La misma ventana que la hidráulica: las tres simulaciones del ciclo se
      // guardan juntas y hablaban de periodos distintos —aquí iban 24 h y 1 h
      // fijas, que además el motor de entonces ni miraba—.
      const qualityRes = await window.electronAPI.wntr.runWaterQualitySimulation({
        network_file: networkData.name,
        parameter: qualityParameter,
        duration: simulationDuration,
        timestep: simulationTimestep / 60,
        ...(qualityParameter === 'TRACE' ? { trace_node: fuenteElegida } : {}),
      });
      setSimulationResults(prev => ({ ...prev, quality: qualityRes }));
      setSimulationProgress(70);

      // 3. Scenario (Pipe Closure - standard test)
      const scenarioRes = await window.electronAPI.wntr.runScenarioSimulation({
        network_file: networkData.name,
        scenario_type: 'pipe_closure', start_time: 0, duration: 24, components: []
      });
      setSimulationResults(prev => ({ ...prev, scenario: scenarioRes }));
      setSimulationProgress(100);

      // Save simulations to project
      if (currentProject && networkData) {
        const currentNetwork = currentProject.networks.find(n => n.name === networkData.name);
        const networkId = currentNetwork?.id || 'unknown';

        // Save each simulation type
        if (hydraulicRes.success) {
          handleSaveCalculationToProject('Simulación Hidráulica', networkId, hydraulicRes.data);
        }
        if (qualityRes.success) {
          handleSaveCalculationToProject('Calidad del Agua', networkId, qualityRes.data);
        }
        if (scenarioRes.success) {
          handleSaveCalculationToProject('Simulación de Escenario', networkId, scenarioRes.data);
        }
      }

      // Notify completion (using hydraulic as primary for legacy handlers if any)
      if (onSimulationComplete) {
        onSimulationComplete(hydraulicRes);
      }

    } catch (err) {
      setError(err instanceof Error ? err.message : 'Simulation suite failed');
    } finally {
      setIsSimulating(false);
      // setSimulationProgress(0); // Leave at 100 to show success
    }
  }, [networkData, loadedNetworkPath, onSimulationComplete, simulationDuration, simulationTimestep,
      qualityParameter, fuenteElegida, currentProject, handleSaveCalculationToProject]);

  // --- Resilience routines handlers (epic #26) ---

  // #24: Esqueletización de redes
  const handlePreviewSkeletonize = useCallback(async () => {
    if (!networkData) return;
    setIsSkeletonizing(true);
    setSkeletonizeError(null);
    setSkeletonizePreview(null);
    try {
      const res = await window.electronAPI.wntr.skeletonizeNetwork({
        pipe_diameter_threshold_mm: skeletonizeThresholdMm
      });
      if (res.success) {
        setSkeletonizePreview(res.data);
      } else {
        setSkeletonizeError(res.error || 'No se pudo esqueletizar la red');
      }
    } catch (err) {
      setSkeletonizeError(err instanceof Error ? err.message : 'Error al esqueletizar la red');
    } finally {
      setIsSkeletonizing(false);
    }
  }, [networkData, skeletonizeThresholdMm]);

  /**
   * Guarda la red esqueletizada como escenario que cuelga de la red actual, dentro
   * del mismo proyecto (#31). Es lo que pedia el criterio de Luis Mora: la red
   * importada es la carpeta madre y cada escenario una hija con su ruta de
   * resultados, en lugar de un proyecto suelto sin trazabilidad.
   */
  const handleSaveSkeletonizedAsScenario = useCallback(async () => {
    if (!skeletonizePreview || !activeProjectId || !networkData) return;
    const madre = activeNetworks.find(n => n.name === networkData.name);
    if (!madre) {
      setSkeletonizeError('Guarda primero la red original en el proyecto para poder derivar escenarios de ella');
      return;
    }
    try {
      const etiqueta = `esqueletizada ${skeletonizeThresholdMm} mm`;
      const saveRes = await window.electronAPI.wntr.saveINPFile(
        skeletonizePreview.inp_content,
        `${networkData.name}_${skeletonizeThresholdMm}mm.inp`
      );
      if (!saveRes.success || !saveRes.filePath) {
        setSkeletonizeError(saveRes.error || 'Guardado cancelado');
        return;
      }

      const loadRes = await window.electronAPI.wntr.loadINPFromPath(saveRes.filePath);
      if (!loadRes.success || !loadRes.data) {
        setSkeletonizeError(loadRes.error || 'No se pudo leer la red esqueletizada');
        return;
      }

      const res = await window.electronAPI.networkRepository.save({
        projectId: activeProjectId,
        networkData: { ...loadRes.data, name: `${networkData.name} (${etiqueta})` },
        filePath: saveRes.filePath,
        filename: saveRes.filePath.split(/[\\/]/).pop() || 'escenario.inp',
        description: `Escenario derivado de "${networkData.name}": umbral ${skeletonizeThresholdMm} mm, reduccion ${skeletonizePreview.reduction.pipes_pct}% tuberias / ${skeletonizePreview.reduction.junctions_pct}% nudos.`,
        scenario: {
          parentId: madre.id,
          scenarioLabel: etiqueta,
          // La carpeta donde el usuario guardo el .inp es la de resultados del
          // escenario: la elige el, no la impone la aplicacion.
          resultsPath: saveRes.filePath.replace(/[\\/][^\\/]+$/, '')
        }
      });

      if (!res?.success) {
        setSkeletonizeError(res?.duplicate
          ? 'Ya existe un escenario con ese nombre en el proyecto'
          : res?.error || 'No se pudo guardar el escenario');
        return;
      }

      await refreshActiveNetworks();
      await refreshProjects();
      setSkeletonizePreview(null);
    } catch (err) {
      setSkeletonizeError(err instanceof Error ? err.message : 'Error guardando el escenario');
    }
  }, [skeletonizePreview, activeProjectId, networkData, activeNetworks, skeletonizeThresholdMm, refreshActiveNetworks, refreshProjects]);

  const handleSaveSkeletonizedNetwork = useCallback(async () => {
    if (!skeletonizePreview || !currentProject || !networkData) return;
    try {
      const saveRes = await window.electronAPI.wntr.saveINPFile(
        skeletonizePreview.inp_content,
        `${networkData.name}_skeletonized.inp`
      );
      if (!saveRes.success || !saveRes.filePath) {
        setSkeletonizeError(saveRes.error || 'Guardado cancelado');
        return;
      }

      const newProject = await hydraulicService.createProject({
        name: `${currentProject.name} (esqueletizada)`,
        description: `Red esqueletizada a partir de "${currentProject.name}" (umbral ${skeletonizeThresholdMm}mm, reducción ${skeletonizePreview.reduction.pipes_pct}% tuberías / ${skeletonizePreview.reduction.junctions_pct}% nudos). Red original trazable: proyecto "${currentProject.name}" (${currentProject.id}).`,
        type: 'analysis' as any,
        location: { country: '', region: '' }
      });

      const loadRes = await window.electronAPI.wntr.loadINPFromPath(saveRes.filePath);
      if (loadRes.success && loadRes.data) {
        setLoadedNetworkPath(saveRes.filePath);
        await window.electronAPI.networkRepository.save({
          projectId: newProject.id,
          networkData: loadRes.data,
          filePath: saveRes.filePath,
          filename: saveRes.filePath.split(/[\\/]/).pop() || `${loadRes.data.name}.inp`,
          description: `Esqueletizada desde "${currentProject.name}"`
        });
      }

      await refreshProjects();
      setSkeletonizePreview(null);
    } catch (err) {
      setSkeletonizeError(err instanceof Error ? err.message : 'Error al guardar la red esqueletizada');
    }
  }, [skeletonizePreview, currentProject, networkData, skeletonizeThresholdMm, refreshProjects]);

  // #22: Simulación de interrupción del servicio
  const handleSimulateFailure = useCallback(async () => {
    if (!networkData) return;
    const components = failureComponentIds
      .split(',')
      .map(s => s.trim())
      .filter(Boolean)
      .map(id => ({ id }));

    if (components.length === 0) {
      setFailureError('Especifica al menos un componente (ID de tubería, bomba o válvula)');
      return;
    }

    if (demandModuleLphd <= 0) {
      setFailureError('El módulo de demanda tiene que ser mayor que cero');
      return;
    }
    if (availabilityThreshold <= 0 || availabilityThreshold > 1) {
      setFailureError('El umbral de servicio tiene que estar entre 0 y 1');
      return;
    }

    setIsSimulatingFailure(true);
    setFailureError(null);
    try {
      const res = await window.electronAPI.wntr.simulateComponentFailure({
        components,
        duration_hours: failureDurationHours,
        failure_start_hours: failureStartHours,
        restore_hours: failureRestoreHours ? Number(failureRestoreHours) : undefined,
        min_pressure_threshold: minPressureThreshold,
        demand_module_lphd: demandModuleLphd,
        availability_threshold: availabilityThreshold,
        required_pressure: requiredPressure,
        persons_per_connection: personsPerConnection ? Number(personsPerConnection) : undefined
      });

      if (res.success) {
        setFailureResult(res.data);
        // Todos los afectados se resaltan de una vez: son el resultado de la
        // simulación, no algo que el usuario deba ir marcando nudo a nudo.
        const impacted = res.data.population?.event?.affected_nodes ?? [];
        setHighlightedComponents(
          (impacted.length ? impacted : (res.data.affected_nodes ?? [])).map((n: any) => n.id)
        );
        if (currentProject) {
          const currentNetwork = currentProject.networks.find(n => n.name === networkData.name);
          const networkId = currentNetwork?.id || 'unknown';
          handleSaveCalculationToProject(
            `Interrupción de Servicio (PDA): ${res.data.failed_components.join(', ')}`,
            networkId,
            res.data
          );
        }
      } else {
        setFailureError(res.error || 'No se pudo simular la interrupción del servicio');
      }
    } catch (err) {
      setFailureError(err instanceof Error ? err.message : 'Error al simular la interrupción');
    } finally {
      setIsSimulatingFailure(false);
    }
  }, [networkData, failureComponentIds, failureDurationHours, failureStartHours, failureRestoreHours,
      minPressureThreshold, demandModuleLphd, availabilityThreshold, requiredPressure, personsPerConnection,
      currentProject, handleSaveCalculationToProject]);

  // #23: Indicadores de resiliencia
  const handleCalculateResilienceIndicators = useCallback(async () => {
    if (!networkData) return;
    setIsCalculatingIndicators(true);
    setResilienceIndicatorsError(null);
    try {
      const options: any = {
        duration_hours: failureDurationHours,
        min_pressure_threshold: minPressureThreshold
      };
      if (compareWithFailure && failureResult?.failed_components?.length) {
        options.failed_components = failureResult.failed_components.map((id: string) => ({ id }));
        options.failure_start_hours = failureStartHours;
      }

      const res = await window.electronAPI.wntr.calculateResilienceIndicators(options);
      if (res.success) {
        setResilienceIndicatorsResult(res.data);
        if (currentProject) {
          const currentNetwork = currentProject.networks.find(n => n.name === networkData.name);
          const networkId = currentNetwork?.id || 'unknown';
          handleSaveCalculationToProject(t('networkView.resilienceInd'), networkId, res.data);
        }
      } else {
        setResilienceIndicatorsError(res.error || 'No se pudieron calcular los indicadores de resiliencia');
      }
    } catch (err) {
      setResilienceIndicatorsError(err instanceof Error ? err.message : 'Error al calcular los indicadores');
    } finally {
      setIsCalculatingIndicators(false);
    }
  }, [networkData, failureDurationHours, minPressureThreshold, compareWithFailure, failureResult, failureStartHours, currentProject, handleSaveCalculationToProject]);

  const handleExportResilienceCSV = useCallback(() => {
    if (!resilienceIndicatorsResult) return;
    const b = resilienceIndicatorsResult.before;
    const a = resilienceIndicatorsResult.after;
    const d = resilienceIndicatorsResult.delta;
    const rows = [
      ['Métrica', t('networkView.before'), t('networkView.after'), 'Delta'],
      ['Índice de Todini', b.todini_index.toFixed(4), a ? a.todini_index.toFixed(4) : '', d ? d.todini_index.toFixed(4) : ''],
      ['Entropía de red', b.network_entropy.toFixed(4), a ? a.network_entropy.toFixed(4) : '', d ? d.network_entropy.toFixed(4) : ''],
      ['Redundancia hidráulica', b.hydraulic_redundancy.toFixed(4), a ? a.hydraulic_redundancy.toFixed(4) : '', d ? d.hydraulic_redundancy.toFixed(4) : ''],
      ['Nivel de servicio por presión', b.serviceability.pressure_serviceability.toFixed(4), a ? a.serviceability.pressure_serviceability.toFixed(4) : '', d ? d.pressure_serviceability.toFixed(4) : '']
    ];
    // El aviso viaja dentro del fichero: un CSV se reenvía por correo sin la
    // aplicación alrededor, y nadie vuelve a la pantalla original a leerlo (#108).
    const csv = [`# ${t('descargo.avisoExportado')}`, ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = nombreDescarga(['indicadores_resiliencia', networkData?.name || 'red'], 'csv');
    link.click();
    URL.revokeObjectURL(url);
  }, [resilienceIndicatorsResult, networkData]);

  // #25: Curva de fragilidad
  const handleGenerateFragilityCurve = useCallback(async () => {
    if (!networkData) return;
    setIsGeneratingFragility(true);
    setFragilityError(null);
    try {
      const res = await window.electronAPI.wntr.generateFragilityCurve({
        material: fragilityMaterial,
        max_intensity: fragilityMaxIntensity,
        ...(fragilityHazard === 'seismic_mmi' ? { min_intensity: fragilityMinIntensity } : {}),
        hazard_type: fragilityHazard,
        soil_class: fragilitySoil,
        damage_model: fragilityModel,
        ...(coefTanqueDS1 ? { tank_ds1: { median: Number(coefTanqueDS1), beta: Number(coefBeta) } } : {}),
        ...(coefTanqueDS2 ? { tank_ds2: { median: Number(coefTanqueDS2), beta: Number(coefBeta) } } : {}),
        ...(coefBomba ? { pump_ds: { median: Number(coefBomba), beta: Number(coefBeta) } } : {})
      });
      if (res.success) {
        setFragilityResult(res.data);
        setFragilityIdx(Math.max(0, (res.data.intensities?.length ?? 1) - 1));
      } else {
        setFragilityError(res.error || 'No se pudo generar la curva de fragilidad');
      }
    } catch (err) {
      setFragilityError(err instanceof Error ? err.message : 'Error al generar la curva de fragilidad');
    } finally {
      setIsGeneratingFragility(false);
    }
  }, [networkData, fragilityMaterial, fragilityMaxIntensity, fragilityMinIntensity, fragilityHazard, fragilitySoil,
      fragilityModel, coefTanqueDS1, coefTanqueDS2, coefBomba, coefBeta]);

  const handleExportFragilityCSV = useCallback(() => {
    if (!fragilityResult) return;
    // En IMM la intensidad va acompañada del PGV en que se evaluó la curva:
    // sin él, quien reciba el fichero no puede comprobar la conversión.
    const pgvEquivalente: number[] | null = fragilityResult.intensity_unit === 'MMI'
      ? fragilityResult.pgv_equivalent_cm_s
      : null;
    const cabeceraIntensidad = fragilityResult.intensity_unit === 'g'
      ? ['PGA (g)']
      : fragilityResult.intensity_unit === 'MMI'
        ? [t('networkView.mmiShort'), ...(pgvEquivalente ? [t('networkView.csvPgvEquivalent')] : [])]
        : ['PGV (cm/s)'];
    const celdasIntensidad = (v: number, i: number) => [
      v.toFixed(2),
      ...(pgvEquivalente ? [pgvEquivalente[i]?.toFixed(2) ?? ''] : []),
    ];
    const rows = [
      [...cabeceraIntensidad,
       t('networkView.csvPipeProb'), t('networkView.csvExpectedPipes'),
       // Las columnas de las otras clases de suelo solo existen en PGA, que es
       // donde hay tres curvas en pantalla: el fichero lleva lo que se ve.
       ...(fragilityResult.by_soil_class ?? []).map(
         (s: { soil_class: string; alpha_cm_s_per_g: number }) => t('networkView.csvSoilProb', {
           suelo: t(`networkView.${SUELO_CORTO[s.soil_class]}`),
           alfa: s.alpha_cm_s_per_g,
         })
       )],
      ...fragilityResult.intensities.map((v: number, i: number) => [
        ...celdasIntensidad(v, i),
        fragilityResult.pipe_failure_probability[i]?.toFixed(6) ?? '',
        fragilityResult.expected_failed_pipes[i]?.toFixed(2) ?? '',
        ...(fragilityResult.by_soil_class ?? []).map(
          (s: any) => s.probability[i]?.toFixed(6) ?? ''
        )
      ])
    ];
    // El reparto por diámetro va en el mismo fichero, y en formato largo: una
    // fila por diámetro y por intensidad. La tabla de pantalla se lee a una
    // intensidad; costear el daño de varios escenarios pide todas (#94).
    if (fragilityResult.by_diameter?.length) {
      rows.push([]);
      rows.push([...cabeceraIntensidad,
                 t('networkView.csvDiameter'), t('networkView.csvGroupPipes'), t('networkView.csvGroupLength'),
                 t('networkView.csvAffectedPipes'), t('networkView.csvAffectedLength')]);
      fragilityResult.intensities.forEach((v: number, i: number) => {
        fragilityResult.by_diameter.forEach((g: any) => {
          rows.push([
            ...celdasIntensidad(v, i),
            g.diameter_mm.toFixed(1),
            String(g.pipe_count),
            g.length_km.toFixed(4),
            g.affected_pipes[i]?.toFixed(2) ?? '',
            g.affected_length_km[i]?.toFixed(4) ?? ''
          ]);
        });
      });
    }
    // El aviso viaja dentro del fichero: un CSV se reenvía por correo sin la
    // aplicación alrededor, y nadie vuelve a la pantalla original a leerlo (#108).
    const csv = [`# ${t('descargo.avisoExportado')}`, ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = nombreDescarga(['curva_fragilidad', fragilityMaterial, networkData?.name || 'red'], 'csv');
    link.click();
    URL.revokeObjectURL(url);
  }, [fragilityResult, fragilityMaterial, networkData, t]);

  /**
   * La lectura en IMM del eje de la curva (#326).
   *
   * En IMM es el propio eje; en PGV es el eje secundario de arriba, que el
   * motor manda en `mmi_equivalent`. En PGA no hay: pasar por PGV y luego a
   * IMM encadenaría dos correlaciones, y el error de las dos.
   */
  const immFragilidad = useMemo(() => {
    if (!fragilityResult) return null;
    const enImm = fragilityResult.intensity_unit === 'MMI';
    const valores: number[] | null = enImm
      ? fragilityResult.intensities
      : fragilityResult.intensity_unit === 'cm/s' ? fragilityResult.mmi_equivalent ?? null : null;
    if (!valores?.length) return null;
    return { enImm, valores, marcas: marcasRomanas(valores) };
  }, [fragilityResult]);


  // Dashboard Layout Render
  const renderDashboard = () => {
    // 1. RAÍZ DE PROYECTOS, O NINGUNO SELECCIONADO: la lista de proyectos
    if (modo === 'proyectos' || !currentProject) {
      return (
        <ProjectDashboard
          projects={projects}
          onSelectProject={handleSelectProject}
          onOpenProject={handleOpenProject}
          onCreateProject={handleCreateProject}
          onProjectCreated={handleProjectCreated}
          onImportNetwork={handleImportNetwork}
          onDeleteProject={handleDeleteProject}
          activeProjectId={activeProjectId}
          isLoading={cargandoProyectos}
        />
      );
    }

    // 2. PROJECT SELECTED BUT NO NETWORK: Show Welcome with project context
    if (!networkData) {
      return (
        <>
          {/* Project Header Bar */}
          <div className="bg-card border-b border-border px-6 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => clearProjectGlobal()}
                className="text-muted-foreground hover:text-foreground"
              >
                <ChevronDown className="h-4 w-4 mr-2 rotate-90" />
                {t('networkView.projects')}
              </Button>
              <div className="h-4 w-px bg-border" />
              <div className="flex items-center gap-2">
                <FolderOpen className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                <span className="font-semibold text-foreground">{currentProject.name}</span>
              </div>
            </div>
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <div className="flex items-center gap-1">
                <Database className="h-3 w-3" />
                <span>{t('networkView.networksCount', { count: currentProject.networks.length })}</span>
              </div>
              <div className="flex items-center gap-1">
                <Activity className="h-3 w-3" />
                <span>{t('networkView.simsCount', { count: currentProject.calculations.length })}</span>
              </div>
            </div>
          </div>

          {/* Welcome Screen */}
          <div className="flex flex-col items-center justify-center h-[calc(100%-60px)] p-6">
            <Card className="w-full max-w-md">
              <CardHeader className="text-center">
                <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit mb-4">
                  <Network className="h-10 w-10 text-primary" />
                </div>
                <CardTitle>{t('networkView.projectName', { nombre: currentProject.name })}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {currentProject.description && (
                  <p className="text-center text-muted-foreground text-sm">
                    {currentProject.description}
                  </p>
                )}

                <div
                  className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${isLoading ? 'opacity-50 cursor-not-allowed' : 'hover:bg-muted/50 cursor-pointer border-primary/50'
                    }`}
                  onClick={!isLoading ? handleLoadNetwork : undefined}
                >
                  <FileUp className="h-8 w-8 mx-auto mb-3 text-muted-foreground" />
                  <h3 className="font-semibold mb-1">{t('networkView.loadNetwork')}</h3>
                  <p className="text-xs text-muted-foreground">{t('networkView.browseInp')}</p>
                </div>

                {error && (
                  <Alert className="border-red-500/50 text-red-600 bg-red-50 dark:bg-red-900/10">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                )}

                {currentProject.networks.length > 0 && (
                  <div className="pt-4 border-t">
                    <div className="mb-2 flex items-center justify-between">
                      <h4 className="text-sm font-medium">{t('networkView.savedNetworks')}</h4>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-auto px-2 py-1 text-xs"
                        onClick={() => setVerInstantaneas(true)}
                      >
                        <Camera className="mr-1.5 h-3 w-3" />
                        {t('networkView.snapshots')}
                      </Button>
                    </div>
                    <div className="space-y-2">
                      {currentProject.networks.map((net) => (
                        <div key={net.id} className={`flex items-center gap-1 ${net.parentId ? 'ml-4' : ''}`}>
                        <Button
                          variant="outline"
                          size="sm"
                          className="flex-1 justify-start text-xs min-w-0"
                          onClick={async () => {
                            // Datos y .inp desde la base de datos: la red se abre
                            // aunque el fichero original ya no este en disco.
                            const res = await window.electronAPI.networkRepository.load(net.id);
                            if (!res?.success) {
                              setError(res?.error || 'No se pudo abrir la red guardada');
                              return;
                            }
                            setNetworkData(res.data);
                            setLoadedNetworkPath(res.filePath ?? null);
                            // El backend debe quedarse con la misma red que se
                            // muestra, o las simulaciones correrian sobre otra.
                            // La red se pinta antes de esperar esto —sale de la
                            // base y es inmediato—, asi que quien simule tiene
                            // que reasegurarse por su cuenta; si falla, se dice,
                            // porque es la diferencia entre poder simular y no.
                            if (res.filePath) {
                              try {
                                const carga = await window.electronAPI.wntr.loadINPFromPath(res.filePath);
                                if (!carga?.success) {
                                  setError(carga?.error || t('messages.viewNotSimulate'));
                                }
                              } catch (err) {
                                logger.warn('Could not reload INP file:', err);
                                setError(t('messages.viewNotSimulate'));
                              }
                            }
                          }}
                        >
                          <Database className="h-3 w-3 mr-2" />
                          {net.name}
                          {net.scenarioLabel && (
                            <span className="ml-2 rounded bg-primary/15 px-1.5 py-0.5 text-[10px] font-medium text-primary">
                              {net.scenarioLabel}
                            </span>
                          )}
                          {net.incomplete && (
                            <span
                              className="ml-2 rounded bg-yellow-500/15 px-1.5 py-0.5 text-[10px] font-medium text-yellow-600 dark:text-yellow-500"
                              title={t('networkView.inpMissing')}
                            >
                              {t('networkView.noInp')}
                            </span>
                          )}
                          <span className="ml-auto text-muted-foreground">
                            {t('networkView.nodesCount', { count: net.nodeCount })}
                          </span>
                          {/* Dentro del botón de abrir la red iría anidado, así
                              que el historial va como hermano: un botón dentro de
                              otro no es HTML válido y el clic se volvería
                              impredecible. */}
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7 shrink-0"
                          title={t('networkView.versionHistoryOf', { red: net.name })}
                          onClick={() => setHistorialDe({ id: net.id, nombre: net.name })}
                        >
                          <History className="h-3.5 w-3.5" />
                        </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </>
      );
    }

    // 3. PROJECT + NETWORK LOADED: Show main interface

    return (
      <div className="flex h-[calc(100vh-65px)] overflow-hidden bg-background">
        {/* Left Sidebar - Controls & Results */}
        <div className={`shrink-0 border-r bg-card flex flex-col h-full shadow-lg z-10 transition-all duration-300 ${isLeftSidebarCollapsed ? 'w-0 overflow-hidden' : 'w-80 xl:w-[400px]'}`}>
          <div className="p-4 border-b flex items-center justify-between bg-muted/30">
            <div className="flex items-center gap-2 overflow-hidden">
              <Database className="h-4 w-4 shrink-0 text-primary" />
              <span className="font-semibold truncate" title={networkData.name}>{networkData.name}</span>
            </div>
            <Button variant="ghost" size="icon" onClick={() => setNetworkData(null)} title={t('networkView.closeNetwork')}>
              <FileUp className="h-4 w-4" />
            </Button>
          </div>

          <Tabs value={pestana} onValueChange={setPestana} className="flex-1 flex flex-col min-h-0">
            <div className="px-4 pt-2 border-b bg-muted/10">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="simulate" title={t('networkView.tabs.simulate')}>
                  <Play className="h-4 w-4" />
                </TabsTrigger>
                <TabsTrigger value="analyze" title={t('networkView.tabs.analyze')}>
                  <Target className="h-4 w-4" />
                </TabsTrigger>
                <TabsTrigger value="resilience" title={t('networkView.tabs.resilience')}>
                  <ShieldAlert className="h-4 w-4" />
                </TabsTrigger>

              </TabsList>
            </div>

            <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
              {/* SIMULATION TAB */}
              <TabsContent value="simulate" className="mt-0 space-y-4">
                <div className="space-y-4">
                  <h3 className="font-semibold text-sm flex items-center gap-2">
                    <Activity className="h-4 w-4 text-blue-500" />
                    {t('networkView.sim.title')}
                  </h3>

                  <div className="p-3 bg-muted/20 rounded-lg text-sm space-y-2">
                    <p className="text-xs text-muted-foreground">
                      {t('networkView.sim.description')}
                    </p>

                    <div className="grid grid-cols-2 gap-2 mt-2">
                      <label className="block bg-background p-2 rounded border cursor-text">
                        <span className="block text-[10px] text-muted-foreground mb-1">{t('networkView.sim.duration')}</span>
                        <input
                          type="number"
                          min={0}
                          value={simulationDuration}
                          onChange={(e) => setSimulationDuration(sinNegativos(e.target.value))}
                          className="w-full py-0.5 bg-transparent font-mono text-sm border-b border-border focus:outline-hidden focus:border-primary"
                        />
                      </label>
                      <label className="block bg-background p-2 rounded border cursor-text">
                        <span className="block text-[10px] text-muted-foreground mb-1">{t('networkView.sim.timestep')}</span>
                        <input
                          type="number"
                          min={0}
                          value={simulationTimestep}
                          onChange={(e) => setSimulationTimestep(sinNegativos(e.target.value))}
                          className="w-full py-0.5 bg-transparent font-mono text-sm border-b border-border focus:outline-hidden focus:border-primary"
                        />
                      </label>
                    </div>

                    {/* Qué se sigue en la simulación de calidad. Antes sólo se
                        pedía la edad del agua porque era lo único que el motor
                        sabía dar. */}
                    <div className="grid grid-cols-2 gap-2">
                      <label className="block bg-background p-2 rounded border cursor-pointer">
                        <span className="block text-[10px] text-muted-foreground mb-1">{t('networkView.waterQuality')}</span>
                        <select
                          value={qualityParameter}
                          onChange={(e) => setQualityParameter(e.target.value as 'AGE' | 'TRACE' | 'CHEMICAL')}
                          className="w-full py-0.5 bg-transparent text-sm border-b border-border focus:outline-hidden focus:border-primary"
                        >
                          <option value="AGE">{t('networkView.waterAge')}</option>
                          <option value="TRACE" disabled={fuentesDeTrazado.length === 0}>
                            {t('networkView.tracerSource')}
                          </option>
                          <option value="CHEMICAL">{t('networkView.fileSubstance')}</option>
                        </select>
                      </label>
                      {qualityParameter === 'TRACE' && (
                        <label className="block bg-background p-2 rounded border cursor-pointer">
                          <span className="block text-[10px] text-muted-foreground mb-1">{t('networkView.traceSource')}</span>
                          <select
                            value={fuenteElegida}
                            onChange={(e) => setTraceNode(e.target.value)}
                            className="w-full py-0.5 bg-transparent text-sm border-b border-border focus:outline-hidden focus:border-primary"
                          >
                            {fuentesDeTrazado.map(id => (
                              <option key={id} value={id}>{id}</option>
                            ))}
                          </select>
                        </label>
                      )}
                    </div>
                  </div>

                  <Button
                    className="w-full"
                    onClick={handleRunAllSimulations}
                    disabled={isSimulating}
                  >
                    {isSimulating ? (
                      <>
                        <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                        {t('networkView.runningSims')}
                      </>
                    ) : (
                      <>
                        <Play className="h-4 w-4 mr-2" />
                        {t('networkView.sim.run')}
                      </>
                    )}
                  </Button>

                  {isSimulating && <Progress value={simulationProgress} className="h-2" />}

                  {/* Simulation Results (Hydraulic, Quality, Scenario) */}
                  <div className="space-y-4 pt-4 border-t">
                    {/* Hydraulic Simulation */}
                    {simulationResults?.hydraulic?.data ? (
                      <Card>
                        <CardHeader className="p-3 pb-0">
                          <CardTitle className="text-xs font-bold uppercase text-muted-foreground">{t('networkView.sim.hydraulic')}</CardTitle>
                        </CardHeader>
                        <CardContent className="p-3 text-sm space-y-2">
                          <div className="flex justify-between">
                            <span>{t('networkView.sim.status')}</span>
                            <span className="font-medium text-green-600">{t('networkView.sim.completed')}</span>
                          </div>
                          {/* Simular desde el visor no mide el tiempo de ejecución,
                              y la fila se quedaba en un «s» suelto. */}
                          {simulationResults.hydraulic.data.execution_time !== undefined && (
                            <div className="flex justify-between">
                              <span>{t('networkView.sim.duration_')}</span>
                              <span className="font-mono">{simulationResults.hydraulic.data.execution_time.toFixed(2)}s</span>
                            </div>
                          )}
                          <div className="flex justify-between">
                            <span>{t('networkView.sim.nodesLinks')}</span>
                            <span className="font-mono">{Object.keys(simulationResults.hydraulic.data.node_results || {}).length}/{Object.keys(simulationResults.hydraulic.data.link_results || {}).length}</span>
                          </div>
                          {/* Detailed Stats */}
                          {simulationResults.hydraulic.data.stats && (
                            <div className="pt-2 border-t space-y-2">
                              <div className="text-[10px] text-muted-foreground font-semibold">{t('networkView.sim.pressure')}</div>
                              <div className="grid grid-cols-3 gap-1 text-xs">
                                <div>
                                  <div className="text-[9px] text-muted-foreground">{t('networkView.sim.min')}</div>
                                  <div className="font-mono">{simulationResults.hydraulic.data.stats.pressure?.min?.toFixed(2)}</div>
                                </div>
                                <div>
                                  <div className="text-[9px] text-muted-foreground">{t('networkView.sim.avg')}</div>
                                  <div className="font-mono">{simulationResults.hydraulic.data.stats.pressure?.mean?.toFixed(2)}</div>
                                </div>
                                <div>
                                  <div className="text-[9px] text-muted-foreground">{t('networkView.sim.max')}</div>
                                  <div className="font-mono">{simulationResults.hydraulic.data.stats.pressure?.max?.toFixed(2)}</div>
                                </div>
                              </div>
                              {/* El caudal sale del motor en m³/s y la cabecera promete l/s: sin
                                  convertir, una punta de 830 l/s se leía «0.83 l/s» (#77). */}
                              <div className="text-[10px] text-muted-foreground font-semibold mt-2">{t('networkView.sim.flowVel')}</div>
                              <div className="grid grid-cols-2 gap-1 text-xs">
                                <div>
                                  <div className="text-[9px] text-muted-foreground">{t('networkView.sim.maxFlow')}</div>
                                  <div className="font-mono">{enUnidadDePresentacion(simulationResults.hydraulic.data.stats.flow?.max ?? 0, 'caudal').toFixed(2)}</div>
                                </div>
                                <div>
                                  <div className="text-[9px] text-muted-foreground">{t('networkView.sim.maxVel')}</div>
                                  <div className="font-mono">{simulationResults.hydraulic.data.stats.velocity?.max?.toFixed(2)}</div>
                                </div>
                              </div>
                              <div className="flex justify-between text-xs mt-1">
                                <div className="text-[10px] text-muted-foreground">{t('networkView.sim.totalLength')}</div>
                                <div className="font-mono">{simulationResults.hydraulic.data.stats.flow?.total_demand?.toFixed(2)} km</div>
                              </div>
                            </div>
                          )}
                          {/* Al pie de la cifra, que es donde alguien la va a
                              usar para decidir algo (#108). */}
                          <AvisoDescargo />
                        </CardContent>
                      </Card>
                    ) : (
                      simulationResults?.hydraulic?.success === false ? (
                        <Alert variant="destructive" className="mt-2 text-xs">
                          <AlertCircle className="h-3 w-3 inline mr-1" />
                          <span className="font-semibold">{t('networkView.sim.error')}</span> {simulationResults.hydraulic.error || t('networkView.sim.unknownError')}
                        </Alert>
                      ) : (
                        !isSimulating && (
                          <div className="text-xs text-muted-foreground text-center p-4 border border-dashed rounded bg-muted/20">
                            {t('networkView.sim.empty')}
                          </div>
                        )
                      )
                    )}

                    {/* Water Quality Results */}
                    {simulationResults?.quality && (
                      <Card>
                        <CardHeader className="p-3 pb-0">
                          <CardTitle className="text-xs font-bold uppercase text-muted-foreground">{t('networkView.sim.waterQuality')}</CardTitle>
                        </CardHeader>
                        <CardContent className="p-3 text-sm space-y-2">
                          {/* Cuando no se puede simular se dice por qué, en vez de
                              rellenar el hueco con cifras: la calidad la resuelve
                              el motor de EPANET, que en algún equipo puede no
                              arrancar. */}
                          {!simulationResults.quality.success ? (
                            <Alert variant="destructive" className="text-xs">
                              <AlertCircle className="h-3 w-3 inline mr-1" />
                              {simulationResults.quality.error || 'No se pudo simular la calidad del agua.'}
                            </Alert>
                          ) : (
                            <>
                              <div className="flex justify-between">
                                <span>{t('networkView.sim.status')}</span>
                                <span className="font-medium text-green-600">{t('networkView.sim.completed')}</span>
                              </div>
                              <div className="flex justify-between">
                                <span>{t('networkView.sim.duration_')}</span>
                                <span className="font-mono">{simulationResults.quality.data.execution_time?.toFixed(2)}s</span>
                              </div>
                              {/* WQ Stats */}
                              {simulationResults.quality.data.stats?.quality && (
                                <div className="pt-2 border-t space-y-2">
                                  <div className="text-[10px] text-muted-foreground font-semibold">
                                    {simulationResults.quality.data.stats.quality.parameter}
                                    {simulationResults.quality.data.stats.quality.unit && ` (${simulationResults.quality.data.stats.quality.unit})`}
                                  </div>
                                  <div className="grid grid-cols-3 gap-1 text-xs">
                                    <div>
                                      <div className="text-[9px] text-muted-foreground">{t('networkView.sim.min')}</div>
                                      <div className="font-mono">{simulationResults.quality.data.stats.quality.min?.toFixed(2)}</div>
                                    </div>
                                    <div>
                                      <div className="text-[9px] text-muted-foreground">{t('networkView.sim.avg')}</div>
                                      <div className="font-mono">{simulationResults.quality.data.stats.quality.mean?.toFixed(2)}</div>
                                    </div>
                                    <div>
                                      <div className="text-[9px] text-muted-foreground">{t('networkView.sim.max')}</div>
                                      <div className="font-mono">{simulationResults.quality.data.stats.quality.max?.toFixed(2)}</div>
                                    </div>
                                  </div>
                                </div>
                              )}
                            </>
                          )}
                          <AvisoDescargo />
                        </CardContent>
                      </Card>
                    )}

                    {/* Scenario Results */}
                    {simulationResults?.scenario?.data && (
                      <Card>
                        <CardHeader className="p-3 pb-0">
                          <CardTitle className="text-xs font-bold uppercase text-muted-foreground">{t('networkView.scenario')}</CardTitle>
                        </CardHeader>
                        <CardContent className="p-3 text-sm space-y-2">
                          <div className="flex justify-between">
                            <span>{t('networkView.sim.status')}</span>
                            <span className="font-medium text-green-600">{t('networkView.sim.completed')}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>{t('networkView.sim.duration_')}</span>
                            <span className="font-mono">{simulationResults.scenario.data.execution_time?.toFixed(2)}s</span>
                          </div>
                          {/* Scenario Stats */}
                          {simulationResults.scenario.data.stats && (
                            <div className="pt-2 border-t space-y-2">
                              <div className="text-[10px] text-muted-foreground font-semibold">{t('networkView.sim.pressure')}</div>
                              <div className="grid grid-cols-3 gap-1 text-xs">
                                <div>
                                  <div className="text-[9px] text-muted-foreground">{t('networkView.sim.min')}</div>
                                  <div className="font-mono">{simulationResults.scenario.data.stats.pressure?.min?.toFixed(2)}</div>
                                </div>
                                <div>
                                  <div className="text-[9px] text-muted-foreground">{t('networkView.mean')}</div>
                                  <div className="font-mono">{simulationResults.scenario.data.stats.pressure?.mean?.toFixed(2)}</div>
                                </div>
                                <div>
                                  <div className="text-[9px] text-muted-foreground">{t('networkView.sim.max')}</div>
                                  <div className="font-mono">{simulationResults.scenario.data.stats.pressure?.max?.toFixed(2)}</div>
                                </div>
                              </div>
                              <div className="text-[10px] text-muted-foreground font-semibold mt-2">{t('networkView.sim.flowVel')}</div>
                              <div className="grid grid-cols-2 gap-1 text-xs">
                                <div>
                                  <div className="text-[9px] text-muted-foreground">{t('networkView.sim.maxFlow')}</div>
                                  <div className="font-mono">{enUnidadDePresentacion(simulationResults.scenario.data.stats.flow?.max ?? 0, 'caudal').toFixed(2)}</div>
                                </div>
                                <div>
                                  <div className="text-[9px] text-muted-foreground">{t('networkView.sim.maxVel')}</div>
                                  <div className="font-mono">{simulationResults.scenario.data.stats.velocity?.max?.toFixed(2)}</div>
                                </div>
                              </div>
                            </div>
                          )}
                          <div className="text-xs text-muted-foreground">
                            {simulationResults.scenario.data.summary?.note}
                          </div>
                          <AvisoDescargo />
                        </CardContent>
                      </Card>
                    )}
                  </div>
                </div>


              </TabsContent>

              {/* ANALYSIS TAB */}
              <TabsContent value="analyze" className="mt-0 space-y-4">
                <div className="space-y-4">
                  <h3 className="font-semibold text-sm flex items-center gap-2">
                    <Target className="h-4 w-4 text-purple-500" />
                    {t('networkView.analysis.title')}
                  </h3>

                  {/* Eficiencia energética del bombeo (#42) */}
                  <div className="border-t pt-4">
                    <PanelEnergia projectId={activeProjectId} redId={redGuardadaId} hayRed={!!networkData} horasFichero={horasFicheroH} />
                  </div>

                  <Button
                    className="w-full"
                    onClick={handleRunAllAnalyses}
                    disabled={isAnalyzing}
                  >
                    {isAnalyzing ? (
                      <>
                        <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                        {t('networkView.analyzing')}
                      </>
                    ) : (
                      <>
                        <Target className="h-4 w-4 mr-2" />
                        {t('networkView.analysis.run')}
                      </>
                    )}
                  </Button>
                  {isAnalyzing && <Progress value={analysisProgress} className="h-2" />}

                  {/* Analysis Results */}
                  <div className="space-y-4 pt-4 border-t">
                    {analysisResults.topology?.data && (
                      <Card>
                        <CardHeader className="p-3 pb-0">
                          <CardTitle className="text-xs font-bold uppercase text-muted-foreground">{t('networkView.analysis.topology')}</CardTitle>
                        </CardHeader>
                        <CardContent className="p-3 text-sm space-y-1">
                          <div className="flex justify-between"><span>{t('networkView.analysis.density')}:</span> <span className="font-mono">{analysisResults.topology.data.topology_metrics.basic_metrics?.density?.toFixed(4)}</span></div>
                          <div className="flex justify-between"><span>{t('networkView.analysis.avgDegree')}:</span> <span className="font-mono">{analysisResults.topology.data.topology_metrics.basic_metrics?.average_degree?.toFixed(2)}</span></div>
                        </CardContent>
                      </Card>
                    )}

                    {analysisResults.criticality?.data && (
                      <Card>
                        <CardHeader className="p-3 pb-0">
                          <CardTitle className="text-xs font-bold uppercase text-muted-foreground">{t('networkView.analysis.criticality')}</CardTitle>
                        </CardHeader>
                        <CardContent className="p-3 text-sm space-y-1">
                          <div className="text-xs text-muted-foreground mb-1">{t('networkView.topCritical')}</div>
                          <div className="flex flex-wrap gap-1">
                            {analysisResults.criticality.data.criticality_analysis?.top_critical_nodes?.slice(0, 3).map((n: any) => (
                              <Badge
                                key={n[0]}
                                variant={highlightedComponents.includes(n[0]) ? "default" : "outline"}
                                className="text-[10px] h-5 cursor-pointer hover:bg-primary/20"
                                onClick={() => setHighlightedComponents(prev => prev.includes(n[0]) ? prev.filter(x => x !== n[0]) : [...prev, n[0]])}
                              >
                                {n[0]}
                              </Badge>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    )}

                    {analysisResults.resilience?.data && (
                      <Card>
                        <CardHeader className="p-3 pb-0">
                          <CardTitle className="text-xs font-bold uppercase text-muted-foreground">{t('networkView.analysis.resilience')}</CardTitle>
                        </CardHeader>
                        <CardContent className="p-3 text-sm space-y-1">
                          {/* Accessing proper nested data based on known structure */}
                          <div className="flex justify-between">
                            <span>{t('networkView.analysis.hydraulic')}:</span>
                            <span className="font-mono">{analysisResults.resilience.data.resilience_metrics?.hydraulic?.todini_index?.toFixed(4) || 'N/A'}</span>
                          </div>
                          {/* El Todini se promedia paso a paso, así que la cifra
                              depende de la ventana. Sin decirlo, la misma red
                              parecía contradecirse entre paneles (#142). */}
                          {horasFicheroH !== null && (
                            <div className="text-[10px] text-muted-foreground -mt-0.5">
                              {t('networkView.window.average', { horas: formatearHoras(horasFicheroH) })}
                            </div>
                          )}
                          <div className="flex justify-between">
                            <span>{t('networkView.analysis.service')}:</span>
                            {/* En porcentaje, como en el panel de indicadores: es
                                una fracción de nudos, y la misma cifra salía aquí
                                como 0.9812 y allí como 98,1 % (#89 · H3). */}
                            <span className="font-mono">
                              {typeof analysisResults.resilience.data.resilience_metrics?.serviceability?.pressure_serviceability === 'number'
                                ? `${(analysisResults.resilience.data.resilience_metrics.serviceability.pressure_serviceability * 100).toFixed(1)}%`
                                : 'N/A'}
                            </span>
                          </div>
                        </CardContent>
                      </Card>
                    )}
                  </div>
                </div>
              </TabsContent>

              {/* RESULTS TAB - Aggregating Analysis/Sim Results */}

              {/* RESILIENCE TAB (epic #26) */}
              <TabsContent value="resilience" className="mt-0 space-y-4">
                <div className="space-y-6">
                  <h3 className="font-semibold text-sm flex items-center gap-2">
                    <ShieldAlert className="h-4 w-4 text-amber-500" />
                    {t('networkView.resilienceRun')}
                  </h3>

                  {/* Skeletonization (#24) */}
                  <div className="space-y-2 p-3 bg-muted/20 rounded-lg">
                    <h4 className="text-xs font-semibold flex items-center gap-2 text-foreground">
                      <Scissors className="h-3.5 w-3.5" /> {t('networkView.skeletonTitle')}
                    </h4>
                    <p className="text-[11px] text-muted-foreground">
                      {t('networkView.skeletonHint')}
                    </p>
                    <AvisoDuracion>{t('networkView.nearMinute')}</AvisoDuracion>
                    <div className="bg-background p-2 rounded border">
                      <div className="text-[10px] text-muted-foreground mb-1">{t('networkView.diameterThr')}</div>
                      <input
                        type="number"
                        min={0}
                        value={skeletonizeThresholdMm}
                        onChange={(e) => setSkeletonizeThresholdMm(sinNegativos(e.target.value))}
                        className="w-full bg-transparent font-mono text-sm border-b border-border focus:outline-hidden focus:border-primary"
                      />
                    </div>
                    <Button size="sm" className="w-full" onClick={handlePreviewSkeletonize} disabled={isSkeletonizing}>
                      {isSkeletonizing ? (
                        <><RefreshCw className="h-3.5 w-3.5 mr-2 animate-spin" /> {t('networkView.skeletonizing')}</>
                      ) : (
                        <><Scissors className="h-3.5 w-3.5 mr-2" /> {t('networkView.runSkeleton')}</>
                      )}
                    </Button>

                    {skeletonizeError && (
                      <Alert variant="destructive" className="text-xs">
                        <AlertCircle className="h-3 w-3 inline mr-1" /> {skeletonizeError}
                      </Alert>
                    )}

                    {skeletonizePreview && (
                      <Card>
                        <CardContent className="p-3 text-xs space-y-2">
                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <div className="text-[10px] text-muted-foreground">{t('networkView.pipes')}</div>
                              <div className="font-mono">
                                {skeletonizePreview.before.pipes} → {skeletonizePreview.after.pipes}{' '}
                                <span className="text-green-600">(-{skeletonizePreview.reduction.pipes_pct}%)</span>
                              </div>
                            </div>
                            <div>
                              <div className="text-[10px] text-muted-foreground">{t('networkView.junctions')}</div>
                              <div className="font-mono">
                                {skeletonizePreview.before.junctions} → {skeletonizePreview.after.junctions}{' '}
                                <span className="text-green-600">(-{skeletonizePreview.reduction.junctions_pct}%)</span>
                              </div>
                            </div>
                          </div>
                          <Button size="sm" className="w-full" onClick={handleSaveSkeletonizedAsScenario}>
                            {t('networkView.saveAsScenario')}
                          </Button>
                          <Button size="sm" variant="outline" className="w-full" onClick={handleSaveSkeletonizedNetwork}>
                            {t('networkView.saveAsProject')}
                          </Button>
                        </CardContent>
                      </Card>
                    )}
                  </div>

                  {/* Service interruption simulation (#22) */}
                  <div className="space-y-2 p-3 bg-muted/20 rounded-lg border-t pt-4">
                    <h4 className="text-xs font-semibold flex items-center gap-2 text-foreground">
                      <Zap className="h-3.5 w-3.5" /> {t('networkView.outageTitle')}
                    </h4>
                    <p className="text-[11px] text-muted-foreground">
                      {t('networkView.outageIntro')}
                    </p>
                    <AvisoDuracion>
                      {t('networkView.fullSimHint')}
                    </AvisoDuracion>
                    <div className="bg-background p-2 rounded border">
                      <div className="text-[10px] text-muted-foreground mb-1">{t('networkView.componentIds')}</div>
                      <input
                        type="text"
                        value={failureComponentIds}
                        onChange={(e) => setFailureComponentIds(e.target.value)}
                        placeholder={t('networkView.idsExample')}
                        className="w-full bg-transparent font-mono text-sm border-b border-border focus:outline-hidden focus:border-primary"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="bg-background p-2 rounded border">
                        <div className="text-[10px] text-muted-foreground mb-1">{t('networkView.failureStart')}</div>
                        <input
                          type="number"
                          min={0}
                          value={failureStartHours}
                          onChange={(e) => setFailureStartHours(sinNegativos(e.target.value))}
                          className="w-full bg-transparent font-mono text-sm border-b border-border focus:outline-hidden focus:border-primary"
                        />
                      </div>
                      <div className="bg-background p-2 rounded border">
                        <div className="text-[10px] text-muted-foreground mb-1">{t('networkView.restoreAt')}</div>
                        <input
                          type="number"
                          min={0}
                          value={failureRestoreHours}
                          onChange={(e) => setFailureRestoreHours(e.target.value === '' ? '' : String(sinNegativos(e.target.value)))}
                          placeholder={t('networkView.permanent')}
                          className="w-full bg-transparent font-mono text-sm border-b border-border focus:outline-hidden focus:border-primary"
                        />
                      </div>
                      <SelectorVentana
                        valor={ventanaSimulacion}
                        onChange={setVentanaSimulacion}
                        horasFichero={horasFicheroH}
                        className="col-span-2"
                      />
                      <div className="bg-background p-2 rounded border">
                        <div className="text-[10px] text-muted-foreground mb-1">{t('networkView.minPressure')}</div>
                        <input
                          type="number"
                          min={0}
                          value={minPressureThreshold}
                          onChange={(e) => setMinPressureThreshold(sinNegativos(e.target.value))}
                          className="w-full bg-transparent font-mono text-sm border-b border-border focus:outline-hidden focus:border-primary"
                        />
                      </div>
                      <div className="bg-background p-2 rounded border">
                        <div className="text-[10px] text-muted-foreground mb-1">{t('networkView.demandModule')}</div>
                        <input
                          type="number"
                          min={0}
                          value={demandModuleLphd}
                          onChange={(e) => setDemandModuleLphd(sinNegativos(e.target.value))}
                          className="w-full bg-transparent font-mono text-sm border-b border-border focus:outline-hidden focus:border-primary"
                        />
                      </div>
                      <div className="bg-background p-2 rounded border">
                        <div className="text-[10px] text-muted-foreground mb-1">{t('networkView.serviceThr')}</div>
                        <input
                          type="number"
                          min={0}
                          max={1}
                          step="0.05"
                          value={availabilityThreshold}
                          onChange={(e) => setAvailabilityThreshold(Math.min(1, sinNegativos(e.target.value)))}
                          className="w-full bg-transparent font-mono text-sm border-b border-border focus:outline-hidden focus:border-primary"
                        />
                      </div>
                      <div className="bg-background p-2 rounded border">
                        <div className="text-[10px] text-muted-foreground mb-1">{t('networkView.fullPressure')}</div>
                        <input
                          type="number"
                          min={0}
                          value={requiredPressure}
                          onChange={(e) => setRequiredPressure(sinNegativos(e.target.value))}
                          className="w-full bg-transparent font-mono text-sm border-b border-border focus:outline-hidden focus:border-primary"
                        />
                      </div>
                      <div className="bg-background p-2 rounded border">
                        <div className="text-[10px] text-muted-foreground mb-1">{t('networkView.perConnection')}</div>
                        <input
                          type="number"
                          min={0}
                          value={personsPerConnection}
                          onChange={(e) => setPersonsPerConnection(e.target.value === '' ? '' : String(sinNegativos(e.target.value)))}
                          placeholder={t('networkView.noCustomers')}
                          className="w-full bg-transparent font-mono text-sm border-b border-border focus:outline-hidden focus:border-primary"
                        />
                      </div>
                    </div>
                    <Button size="sm" className="w-full" onClick={handleSimulateFailure} disabled={isSimulatingFailure}>
                      {isSimulatingFailure ? (
                        <><RefreshCw className="h-3.5 w-3.5 mr-2 animate-spin" /> {t('networkView.simulating')}</>
                      ) : (
                        <><Zap className="h-3.5 w-3.5 mr-2" /> {t('networkView.simulateOutage')}</>
                      )}
                    </Button>

                    {failureError && (
                      <Alert variant="destructive" className="text-xs">
                        <AlertCircle className="h-3 w-3 inline mr-1" /> {failureError}
                      </Alert>
                    )}

                    {failureResult && (
                      <Card>
                        <CardContent className="p-3 text-xs space-y-2">
                          {failureResult.convergence_warnings && !failureResult.convergence_warnings.converged && (
                            <Alert variant="destructive" className="text-[11px]">
                              <AlertTriangle className="h-3 w-3 inline mr-1" />
                              {t('networkView.notConverged')}
                            </Alert>
                          )}
                          <div className="flex justify-between">
                            <span>{t('networkView.affectedNodes')}</span>
                            <span className="font-mono">{failureResult.affected_node_count} / {failureResult.total_junction_count}</span>
                          </div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[10px] text-muted-foreground">
                              {t('networkView.highlighted')}
                            </span>
                            <Button
                              size="sm"
                              variant="ghost"
                              className="h-6 px-2 text-[10px] shrink-0"
                              onClick={() => {
                                const all = failureResult.affected_nodes.map((n: any) => n.id);
                                const todosPuestos = all.every((id: string) => highlightedComponents.includes(id));
                                setHighlightedComponents(todosPuestos ? [] : all);
                              }}
                            >
                              {failureResult.affected_nodes.every((n: any) => highlightedComponents.includes(n.id))
                                ? 'Quitar resaltado'
                                : 'Resaltar todos'}
                            </Button>
                          </div>
                          <div className="flex flex-wrap gap-1">
                            {failureResult.affected_nodes.slice(0, 8).map((n: any) => (
                              <Badge
                                key={n.id}
                                variant={highlightedComponents.includes(n.id) ? "default" : "outline"}
                                className="text-[10px] h-5 cursor-pointer hover:bg-primary/20"
                                onClick={() => setHighlightedComponents(prev => prev.includes(n.id) ? prev.filter(x => x !== n.id) : [...prev, n.id])}
                                title={t('networkView.residualPressure', { presion: n.min_pressure.toFixed(2), horas: impacto(n.outage_hours).toFixed(1) })}
                              >
                                {n.id}
                              </Badge>
                            ))}
                          </div>

                          {failureResult.population && (
                            <>
                              {/* Lo atribuible al evento es la cifra que responde a la pregunta;
                                  el total incluye el déficit que la red ya tenía sin la falla. */}
                              <div className="pt-2 border-t">
                                <div className="text-[10px] text-muted-foreground font-semibold">{t('networkView.outageAttributable')}</div>
                                <div className="grid grid-cols-3 gap-2 mt-1">
                                  <div>
                                    <div className="text-[9px] text-muted-foreground">{t('networkView.people')}</div>
                                    <div className="font-mono text-sm">{impacto(failureResult.population.attributable_to_event.population_affected).toLocaleString()}</div>
                                  </div>
                                  <div>
                                    <div className="text-[9px] text-muted-foreground">{t('networkView.junctions')}</div>
                                    <div className="font-mono text-sm">{impacto(failureResult.population.attributable_to_event.affected_node_count)}</div>
                                  </div>
                                  <div>
                                    <div className="text-[9px] text-muted-foreground">{t('networkView.undelivered')}</div>
                                    <div className="font-mono text-sm">{impacto(failureResult.population.attributable_to_event.undelivered_volume_m3).toFixed(1)}</div>
                                  </div>
                                </div>
                                {failureResult.population.attributable_to_event.clipped_to_zero?.length > 0 && (
                                  <div className="text-[10px] text-muted-foreground mt-1">
                                    En esta interrupción la red queda mejor que en la corrida de referencia en{' '}
                                    {failureResult.population.attributable_to_event.clipped_to_zero.length === 1
                                      ? 'un indicador'
                                      : `${failureResult.population.attributable_to_event.clipped_to_zero.length} indicadores`}
                                    : el impacto atribuible se enseña como cero, porque nadie recupera un servicio que no
                                    había perdido.
                                  </div>
                                )}
                              </div>

                              <div className="pt-2 border-t">
                                <div className="text-[10px] text-muted-foreground font-semibold">{t('networkView.totalWithEvent')}</div>
                                <div className="grid grid-cols-3 gap-2 mt-1">
                                  <div>
                                    <div className="text-[9px] text-muted-foreground">{t('networkView.people')}</div>
                                    <div className="font-mono text-sm">{impacto(failureResult.population.event.population_affected).toLocaleString()}</div>
                                  </div>
                                  <div>
                                    <div className="text-[9px] text-muted-foreground">{t('networkView.maxDeficit')}</div>
                                    <div className="font-mono text-sm">{impacto(failureResult.population.event.max_outage_hours).toFixed(1)}</div>
                                  </div>
                                  <div>
                                    <div className="text-[9px] text-muted-foreground">{t('networkView.undelivered')}</div>
                                    <div className="font-mono text-sm">{impacto(failureResult.population.event.undelivered_volume_m3).toFixed(1)}</div>
                                  </div>
                                </div>
                                <div className="text-[10px] text-muted-foreground mt-1">
                                  {t('networkView.baselineAffected', { afectados: impacto(failureResult.population.baseline.population_affected).toLocaleString(), total: impacto(failureResult.population.total_population).toLocaleString() })}
                                </div>
                              </div>

                              {failureResult.population.connections && (
                                <div className="pt-2 border-t">
                                  <div className="text-[10px] text-muted-foreground font-semibold">{t('networkView.customers')}</div>
                                  <div className="font-mono text-sm">
                                    {failureResult.population.connections.affected_connections.toLocaleString()} de{' '}
                                    {failureResult.population.connections.total_connections.toLocaleString()}
                                  </div>
                                  <div className="text-[10px] text-muted-foreground">
                                    Derivadas de la población con {failureResult.population.connections.persons_per_connection} hab./acometida.
                                  </div>
                                </div>
                              )}

                              {failureResult.population.excluded_negative_demand_nodes?.length > 0 && (
                                <div className="pt-2 border-t text-[10px] text-muted-foreground">
                                  {t('networkView.excludedNodes', { count: failureResult.population.excluded_negative_demand_nodes.length })}{' '}
                                  {failureResult.population.excluded_negative_demand_nodes.map((n: any) => n.id).join(', ')}.
                                </div>
                              )}

                              {failureResult.population.event.affected_nodes?.length > 0 && (
                                <div className="pt-2 border-t">
                                  <div className="text-[10px] text-muted-foreground font-semibold mb-1">{t('networkView.peoplePerNode')}</div>
                                  <div className="max-h-40 overflow-y-auto space-y-1">
                                    {failureResult.population.event.affected_nodes.map((n: any) => (
                                      <div key={n.id} className="flex justify-between font-mono text-[11px]">
                                        <span>{n.id}</span>
                                        <span className="text-muted-foreground">
                                          {impacto(n.population_affected).toLocaleString()} hab · {impacto(n.outage_hours).toFixed(1)} h ·{' '}
                                          {impacto(n.min_service_availability * 100).toFixed(1)}%
                                        </span>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              )}

                              <div className="pt-2 border-t text-[10px] text-muted-foreground">
                                {t('networkView.traceability')} {failureResult.population.traceability.demand_model} ·{' '}
                                {failureResult.population.traceability.simulator} · WNTR{' '}
                                {failureResult.population.traceability.wntr_version} ·{' '}
                                {failureResult.population.traceability.demand_module_lphd} {t('networkView.demandModuleUnit')}{' '}
                                {failureResult.population.traceability.availability_threshold} {t('networkView.servicePressure')}{' '}
                                {failureResult.population.traceability.required_pressure_m} m
                              </div>
                            </>
                          )}
                        </CardContent>
                      </Card>
                    )}
                  </div>

                  {/* Resilience indicators (#23) */}
                  <div className="space-y-2 p-3 bg-muted/20 rounded-lg border-t pt-4">
                    <h4 className="text-xs font-semibold flex items-center gap-2 text-foreground">
                      <Target className="h-3.5 w-3.5" /> {t('networkView.resilienceInd')}
                    </h4>
                    <p className="text-[11px] text-muted-foreground">
                      {t('networkView.todiniHint')}
                    </p>
                    <AvisoDuracion>
                      {t('networkView.compareTwice')}
                    </AvisoDuracion>
                    <label className="flex items-center gap-2 text-xs">
                      <input
                        type="checkbox"
                        checked={compareWithFailure}
                        onChange={(e) => setCompareWithFailure(e.target.checked)}
                        disabled={!failureResult}
                      />
                      Comparar con la interrupción simulada {!failureResult && '(simula una interrupción primero)'}
                    </label>
                    <Button size="sm" className="w-full" onClick={handleCalculateResilienceIndicators} disabled={isCalculatingIndicators}>
                      {isCalculatingIndicators ? (
                        <><RefreshCw className="h-3.5 w-3.5 mr-2 animate-spin" /> {t('networkView.calculating')}</>
                      ) : (
                        <><Target className="h-3.5 w-3.5 mr-2" /> {t('networkView.calcIndicators')}</>
                      )}
                    </Button>

                    {resilienceIndicatorsError && (
                      <Alert variant="destructive" className="text-xs">
                        <AlertCircle className="h-3 w-3 inline mr-1" /> {resilienceIndicatorsError}
                      </Alert>
                    )}

                    {resilienceIndicatorsResult && (
                      <Card>
                        <CardContent className="p-3 text-xs space-y-2">
                          <table className="w-full">
                            <thead>
                              <tr className="text-[10px] uppercase tracking-wide text-muted-foreground border-b border-border">
                                <th className="text-left font-medium pb-1">{t('networkView.indicator')}</th>
                                {resilienceIndicatorsResult.after ? (
                                  <>
                                    <th className="text-right font-medium pb-1">{t('networkView.before')}</th>
                                    <th className="text-right font-medium pb-1">{t('networkView.after')}</th>
                                  </>
                                ) : (
                                  <th className="text-right font-medium pb-1">{t('networkView.currentValue')}</th>
                                )}
                              </tr>
                            </thead>
                            <tbody>
                              {[
                                {
                                  label: 'Índice de Todini',
                                  delta: resilienceIndicatorsResult.delta?.todini_index,
                                  before: resilienceIndicatorsResult.before.todini_index?.toFixed(4),
                                  after: resilienceIndicatorsResult.after?.todini_index?.toFixed(4),
                                },
                                {
                                  label: 'Entropía de red',
                                  delta: resilienceIndicatorsResult.delta?.network_entropy,
                                  before: resilienceIndicatorsResult.before.network_entropy?.toFixed(4),
                                  after: resilienceIndicatorsResult.after?.network_entropy?.toFixed(4),
                                },
                                {
                                  label: 'Redundancia hidráulica',
                                  delta: resilienceIndicatorsResult.delta?.hydraulic_redundancy,
                                  before: resilienceIndicatorsResult.before.hydraulic_redundancy?.toFixed(4),
                                  after: resilienceIndicatorsResult.after?.hydraulic_redundancy?.toFixed(4),
                                },
                                {
                                  label: 'Nivel de servicio por presión',
                                  delta: resilienceIndicatorsResult.delta?.pressure_serviceability,
                                  before: `${(resilienceIndicatorsResult.before.serviceability.pressure_serviceability * 100).toFixed(1)}%`,
                                  after: resilienceIndicatorsResult.after
                                    ? `${(resilienceIndicatorsResult.after.serviceability.pressure_serviceability * 100).toFixed(1)}%`
                                    : undefined,
                                },
                              ].map(({ label, before, after, delta }) => (
                                <tr key={label} className="border-b border-border/40 last:border-0">
                                  <td className="py-1 pr-2">{label}</td>
                                  <td className="py-1 text-right font-mono">{before}</td>
                                  {resilienceIndicatorsResult.after && (
                                    <td className={`py-1 pl-2 text-right font-mono ${delta < 0 ? 'text-red-500' : 'text-green-600'}`}>
                                      {after}
                                    </td>
                                  )}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                          <Button size="sm" className="w-full mt-2" onClick={handleExportResilienceCSV}>
                            <Download className="h-3 w-3 mr-2" /> {t('networkView.exportCsv')}
                          </Button>
                        </CardContent>
                      </Card>
                    )}
                  </div>

                  {/* Fragility curve (#25) */}
                  <div className="space-y-2 p-3 bg-muted/20 rounded-lg border-t pt-4">
                    <h4 className="text-xs font-semibold flex items-center gap-2 text-foreground">
                      <AlertTriangle className="h-3.5 w-3.5" /> {t('networkView.fragilityCurve')}
                    </h4>
                    <p className="text-[11px] text-muted-foreground">
                      {t('networkView.fragilityIntro', {
                        magnitud: fragilityHazard === 'seismic_pga'
                          ? 'PGA'
                          : fragilityHazard === 'seismic_mmi' ? t('networkView.mmiShort') : 'PGV',
                        modelo: fragilityModel === 'ALA_2001' ? 'ALA (2001)' : 'FEMA/HAZUS-MH (2003)',
                      })}{' '}
                      <strong>{t('networkView.expertReview')}</strong>
                    </p>
                    <AvisoDuracion>
                      {t('networkView.curveAllPipes')}
                    </AvisoDuracion>
                    {/**
                      * De dónde sacar la intensidad (#94, punto 3 del Dr. Mora).
                      *
                      * Las normativas de amenaza sísmica de América Latina y el Caribe
                      * no son explícitas en PGV, que es donde está calibrada ALA. Sin
                      * una referencia a mano, el ingeniero acaba poniendo un número
                      * inventado en la casilla, y la curva hereda ese número.
                      */}
                    <p className="text-[10px] text-muted-foreground">
                      {t('networkView.hazardSourceHelp')}{' '}
                      <a
                        href="https://hazard.openquake.org/gem/models/"
                        target="_blank"
                        rel="noreferrer"
                        className="underline hover:text-foreground"
                      >{t('networkView.hazardSourceModels')}</a>{' · '}
                      <a
                        href="https://hazard.openquake.org/gem/images/home/gem_global_seismic_hazard_map_v2018.1.pdf"
                        target="_blank"
                        rel="noreferrer"
                        className="underline hover:text-foreground"
                      >{t('networkView.hazardSourceMap')}</a>
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="bg-background p-2 rounded border">
                        <div className="text-[10px] text-muted-foreground mb-1">{t('networkView.mainMaterial')}</div>
                        <select
                          value={fragilityMaterial}
                          onChange={(e) => setFragilityMaterial(e.target.value)}
                          className="w-full bg-transparent font-mono text-sm border-b border-border focus:outline-hidden focus:border-primary"
                        >
                          <option value="PVC">PVC</option>
                          <option value="HDPE">{t('networkView.matHdpe')}</option>
                          <option value="DI">{t('networkView.matDuctile')}</option>
                          <option value="CI">{t('networkView.matCast')}</option>
                          <option value="AC">{t('networkView.matAsbestos')}</option>
                          <option value="STEEL">{t('networkView.matSteel')}</option>
                          <option value="CONCRETE">{t('networkView.matConcrete')}</option>
                          <option value="DEFAULT">{t('networkView.matGeneric')}</option>
                        </select>
                      </div>
                      <div className="bg-background p-2 rounded border">
                        <div className="text-[10px] text-muted-foreground mb-1">{t('networkView.damageModel')}</div>
                        <select
                          value={fragilityModel}
                          onChange={(e) => setFragilityModel(e.target.value as typeof fragilityModel)}
                          className="w-full bg-transparent font-mono text-sm border-b border-border focus:outline-hidden focus:border-primary"
                        >
                          {/* Nombres de norma: no se traducen. */}
                          <option value="HAZUS_MH">FEMA/HAZUS-MH (2003)</option>
                          <option value="ALA_2001">ALA (2001)</option>
                        </select>
                      </div>
                      <div className="bg-background p-2 rounded border">
                        <div className="text-[10px] text-muted-foreground mb-1">{t('networkView.hazardInput')}</div>
                        <select
                          value={fragilityHazard}
                          onChange={(e) => {
                            const h = e.target.value as typeof fragilityHazard;
                            setFragilityHazard(h);
                            // El tope va en las unidades del eje: 100 cm/s, 1,2 g o IMM X.
                            setFragilityMaxIntensity(h === 'seismic_pga' ? 1.2 : h === 'seismic_mmi' ? 10 : 100);
                            setFragilityMinIntensity(4);
                          }}
                          className="w-full bg-transparent font-mono text-sm border-b border-border focus:outline-hidden focus:border-primary"
                        >
                          {/* Siglas de la magnitud, iguales en los tres idiomas. */}
                          <option value="seismic_pgv">PGV (cm/s)</option>
                          <option value="seismic_pga">PGA (g)</option>
                          <option value="seismic_mmi">{t('networkView.hazardMmi')}</option>
                        </select>
                      </div>
                      {fragilityHazard === 'seismic_pga' && (
                        <div className="bg-background p-2 rounded border">
                          <div className="text-[10px] text-muted-foreground mb-1">{t('networkView.soilClass')}</div>
                          <select
                            value={fragilitySoil}
                            onChange={(e) => setFragilitySoil(e.target.value as typeof fragilitySoil)}
                            className="w-full bg-transparent font-mono text-sm border-b border-border focus:outline-hidden focus:border-primary"
                          >
                            <option value="rock">{t('networkView.soilRock')}</option>
                            <option value="stiff_soil">{t('networkView.soilStiff')}</option>
                            <option value="soft_soil">{t('networkView.soilSoft')}</option>
                          </select>
                        </div>
                      )}
                      {fragilityHazard === 'seismic_mmi' && (
                        <div className="bg-background p-2 rounded border">
                          <div className="text-[10px] text-muted-foreground mb-1">{t('networkView.minMmi')}</div>
                          <input
                            type="number"
                            min={1}
                            max={12}
                            step={0.5}
                            value={fragilityMinIntensity}
                            onChange={(e) => setFragilityMinIntensity(sinNegativos(e.target.value))}
                            className="w-full bg-transparent font-mono text-sm border-b border-border focus:outline-hidden focus:border-primary"
                          />
                        </div>
                      )}
                      <div className="bg-background p-2 rounded border">
                        <div className="text-[10px] text-muted-foreground mb-1">
                          {fragilityHazard === 'seismic_pga'
                            ? t('networkView.maxPga')
                            : fragilityHazard === 'seismic_mmi' ? t('networkView.maxMmi') : t('networkView.maxPgv')}
                        </div>
                        <input
                          type="number"
                          min={0}
                          {...(fragilityHazard === 'seismic_mmi' ? { max: 12, step: 0.5 } : {})}
                          value={fragilityMaxIntensity}
                          onChange={(e) => setFragilityMaxIntensity(sinNegativos(e.target.value))}
                          className="w-full bg-transparent font-mono text-sm border-b border-border focus:outline-hidden focus:border-primary"
                        />
                      </div>
                    </div>
                    {/**
                      * Tanques y bombas (#94).
                      *
                      * Van por PGA, no por PGV. Los coeficientes los pone quien
                      * los tenga: no hay tabla que podamos citar para estos
                      * componentes, y el Dr. Mora pidió dejarlo abierto al
                      * usuario avanzado en vez de fijar números nuestros. Vacío
                      * significa «no dibujes esa curva», no «usa un valor por
                      * defecto»: un defecto inventado se lee como un dato.
                      */}
                    {fragilityHazard === 'seismic_pga' && (
                      <div className="space-y-1 p-2 rounded border bg-background/60">
                        <div className="text-[10px] font-medium">
                          {t('networkView.componentsTitle')}
                        </div>
                        <p className="text-[10px] text-muted-foreground">
                          {t('networkView.componentsHelp')}
                        </p>
                        <div className="grid grid-cols-2 gap-2 pt-1">
                          <label className="text-[10px] text-muted-foreground">
                            {t('networkView.tankDs1')}
                            <input
                              type="number" step="0.01" min={0} placeholder="—"
                              value={coefTanqueDS1}
                              onChange={(e) => setCoefTanqueDS1(e.target.value)}
                              className="w-full bg-transparent font-mono text-sm border-b border-border focus:outline-hidden focus:border-primary"
                            />
                          </label>
                          <label className="text-[10px] text-muted-foreground">
                            {t('networkView.tankDs2')}
                            <input
                              type="number" step="0.01" min={0} placeholder="—"
                              value={coefTanqueDS2}
                              onChange={(e) => setCoefTanqueDS2(e.target.value)}
                              className="w-full bg-transparent font-mono text-sm border-b border-border focus:outline-hidden focus:border-primary"
                            />
                          </label>
                          <label className="text-[10px] text-muted-foreground">
                            {t('networkView.pumpDs')}
                            <input
                              type="number" step="0.01" min={0} placeholder="—"
                              value={coefBomba}
                              onChange={(e) => setCoefBomba(e.target.value)}
                              className="w-full bg-transparent font-mono text-sm border-b border-border focus:outline-hidden focus:border-primary"
                            />
                          </label>
                          <label className="text-[10px] text-muted-foreground">
                            {t('networkView.dispersionBeta')}
                            <input
                              type="number" step="0.05" min={0}
                              value={coefBeta}
                              onChange={(e) => setCoefBeta(e.target.value)}
                              className="w-full bg-transparent font-mono text-sm border-b border-border focus:outline-hidden focus:border-primary"
                            />
                          </label>
                        </div>
                        <p className="text-[10px] text-muted-foreground pt-1">
                          {t('networkView.coefWhere')}{' '}
                          <a
                            href="https://github.com/Boorie-AI/boorie_cliente/issues/94"
                            target="_blank" rel="noreferrer"
                            className="underline hover:text-foreground"
                          >{t('networkView.coefWhereLink')}</a>.
                        </p>
                      </div>
                    )}
                    <Button size="sm" className="w-full" onClick={handleGenerateFragilityCurve} disabled={isGeneratingFragility}>
                      {isGeneratingFragility ? (
                        <><RefreshCw className="h-3.5 w-3.5 mr-2 animate-spin" /> {t('networkView.generating')}</>
                      ) : (
                        <><AlertTriangle className="h-3.5 w-3.5 mr-2" /> {t('networkView.generateCurve')}</>
                      )}
                    </Button>

                    {fragilityError && (
                      <Alert variant="destructive" className="text-xs">
                        <AlertCircle className="h-3 w-3 inline mr-1" /> {fragilityError}
                      </Alert>
                    )}

                    {fragilityResult && (
                      <Card>
                        <CardContent className="p-3 text-xs space-y-2">
                          <div className={
                            fragilityResult.by_soil_class?.length || (immFragilidad && !immFragilidad.enImm) ? 'h-48' : 'h-40'
                          }>
                            <Line
                              data={{
                                labels: fragilityResult.intensities.map(
                                  (v: number) => v.toFixed(
                                    fragilityResult.intensity_unit === 'g' ? 2 : fragilityResult.intensity_unit === 'MMI' ? 1 : 0
                                  )
                                ),
                                /**
                                 * Tres curvas en PGA, una por clase de suelo.
                                 *
                                 * En PGV sigue habiendo una sola: sin alfa que
                                 * aplicar no hay tres lecturas que comparar. La
                                 * clase elegida va en grueso porque es la que
                                 * alimentan la tabla y el CSV.
                                 */
                                datasets: fragilityResult.by_soil_class?.length
                                  ? fragilityResult.by_soil_class.map((suelo: any) => ({
                                    label: t('networkView.seriesSoil', {
                                      suelo: t(`networkView.${SUELO_CORTO[suelo.soil_class]}`),
                                      alfa: suelo.alpha_cm_s_per_g,
                                    }),
                                    data: suelo.probability,
                                    borderColor: COLOR_SUELO[suelo.soil_class],
                                    borderWidth: suelo.soil_class === fragilityResult.soil_class ? 2.5 : 1.5,
                                    pointRadius: 0,
                                    tension: 0.3,
                                  }))
                                  : [{
                                    label: t('networkView.seriesPipeFailure'),
                                    data: fragilityResult.pipe_failure_probability,
                                    borderColor: 'rgb(234, 88, 12)',
                                    backgroundColor: 'rgba(234, 88, 12, 0.3)',
                                    borderWidth: 2,
                                    pointRadius: 0,
                                    tension: 0.3
                                  }]
                              }}
                              options={{
                                responsive: true,
                                maintainAspectRatio: false,
                                animation: { duration: 0 },
                                plugins: {
                                  legend: {
                                    display: !!fragilityResult.by_soil_class?.length,
                                    position: 'bottom',
                                    labels: { boxWidth: 8, font: { size: 9 } },
                                  },
                                  tooltip: {
                                    callbacks: {
                                      // El eje en IMM solo rotula grados enteros; el
                                      // punto lleva el decimal y el PGV en que de verdad
                                      // se evaluó la curva (#326).
                                      ...(immFragilidad?.enImm ? {
                                        title: (items: { dataIndex: number }[]) => {
                                          const i = items[0]?.dataIndex ?? 0;
                                          const mmi = fragilityResult.intensities[i] as number;
                                          return t('networkView.tooltipMmi', {
                                            mmi: mmi.toFixed(1),
                                            romano: aRomano(mmi),
                                            pgv: (fragilityResult.pgv_equivalent_cm_s?.[i] as number | undefined)?.toFixed(1) ?? '—',
                                          });
                                        },
                                      } : {}),
                                      // Las dos lecturas de una vez, que es lo que se
                                      // quiere saber al mirar un punto de la curva (#94).
                                      // Con las tres clases de suelo encima hace falta
                                      // además saber de cuál es el punto.
                                      label: (ctx: { parsed: { y: number }; dataset: { label?: string } }) =>
                                        (fragilityResult.by_soil_class?.length ? `${ctx.dataset.label}: ` : '') +
                                        t('networkView.tooltipPipes', {
                                          pct: (ctx.parsed.y * 100).toFixed(1),
                                          afectadas: (ctx.parsed.y * fragilityResult.pipe_count).toFixed(1),
                                          total: fragilityResult.pipe_count,
                                        }),
                                    },
                                  },
                                },
                                scales: {
                                  x: {
                                    title: {
                                      display: true,
                                      text: fragilityResult.intensity_unit === 'g'
                                        ? 'PGA (g)'
                                        : immFragilidad?.enImm ? t('networkView.axisMmi') : 'PGV (cm/s)',
                                      font: { size: 9 },
                                    },
                                    ticks: immFragilidad?.enImm
                                      ? {
                                        autoSkip: false,
                                        maxRotation: 0,
                                        font: { size: 9 },
                                        callback: (_v: string | number, i: number) => immFragilidad.marcas[i],
                                      }
                                      : { maxTicksLimit: 6, font: { size: 9 } },
                                  },
                                  // La IMM equivalente arriba, para quien piensa en
                                  // grados de Mercalli aunque meta PGV (#326).
                                  ...(immFragilidad && !immFragilidad.enImm ? {
                                    x2: {
                                      type: 'category' as const,
                                      position: 'top' as const,
                                      labels: immFragilidad.valores.map((v: number) => v.toFixed(1)),
                                      title: { display: true, text: t('networkView.axisMmiEquivalent'), font: { size: 9 } },
                                      ticks: {
                                        autoSkip: false,
                                        maxRotation: 0,
                                        font: { size: 9 },
                                        callback: (_v: string | number, i: number) => immFragilidad.marcas[i],
                                      },
                                      grid: { drawOnChartArea: false },
                                    },
                                  } : {}),
                                  // El eje horizontal ya decía qué medía; el vertical iba de 0
                                  // a 1 sin decirlo, y el nombre de la serie no se ve porque
                                  // esta gráfica tiene la leyenda apagada (#89).
                                  y: {
                                    min: 0,
                                    max: 1,
                                    title: { display: true, text: t('networkView.axisFailureProb'), font: { size: 9 } },
                                    ticks: { font: { size: 9 } },
                                  },
                                  /**
                                   * Las tuberías afectadas, a la derecha (#94).
                                   *
                                   * No es una segunda línea, y a propósito: el número
                                   * esperado es la probabilidad multiplicada por las
                                   * tuberías de la red, así que la curva sería la misma
                                   * y quedaría exactamente encima. Lo que hace falta no
                                   * es otra serie, es la otra regla para leer ésta.
                                   */
                                  y1: {
                                    position: 'right',
                                    min: 0,
                                    max: fragilityResult.pipe_count,
                                    title: {
                                      display: true,
                                      text: t('networkView.axisAffectedPipes', { total: fragilityResult.pipe_count }),
                                      font: { size: 9 },
                                    },
                                    // El tope de la escala es el número de tuberías, que
                                    // rara vez es redondo: con los cortes automáticos, el
                                    // «117» de Net3 quedaba pegado al «100». Menos marcas y
                                    // enteras.
                                    ticks: {
                                      font: { size: 9 },
                                      maxTicksLimit: 5,
                                      callback: (v: string | number) => Math.round(Number(v)),
                                    },
                                    grid: { drawOnChartArea: false },
                                  },
                                }
                              }}
                            />
                          </div>
                          <div className="flex justify-between">
                            <span>
                              {fragilityResult.intensity_unit === 'g'
                                ? t('networkView.expectedPipesPga')
                                : fragilityResult.intensity_unit === 'MMI'
                                  ? t('networkView.expectedPipesMmi')
                                  : t('networkView.expectedPipes')}
                            </span>
                            <span className="font-mono">
                              {fragilityResult.expected_failed_pipes[fragilityResult.expected_failed_pipes.length - 1]?.toFixed(1)} / {fragilityResult.pipe_count}
                            </span>
                          </div>
                          {/**
                            * Las tres curvas juntas, como la Figura 4 del anexo 2
                            * del Dr. Mora: tubería, tanque y bomba sobre el mismo
                            * PGA. Solo aparece si el usuario dio coeficientes; si
                            * no, no hay nada honesto que dibujar.
                            *
                            * Aquí sí son series distintas, al contrario que las
                            * tuberías afectadas: cada componente tiene su propia
                            * mediana, así que las curvas no se superponen.
                            */}
                          {fragilityResult.components && (
                            fragilityResult.components.tank_ds1
                            || fragilityResult.components.tank_ds2
                            || fragilityResult.components.pump_ds
                          ) && (
                            <div className="pt-1 border-t space-y-1">
                              <div className="text-[11px] font-medium">
                                {t('networkView.componentsChart', {
                                  tanques: fragilityResult.components.tank_count,
                                  bombas: fragilityResult.components.pump_count,
                                })}
                              </div>
                              <div className="h-36">
                                <Line
                                  data={{
                                    labels: fragilityResult.intensities.map((v: number) => v.toFixed(2)),
                                    datasets: [
                                      {
                                        label: t('networkView.seriesPipe'),
                                        data: fragilityResult.pipe_failure_probability,
                                        borderColor: 'rgb(234, 88, 12)',
                                        borderWidth: 2, pointRadius: 0, tension: 0.3,
                                      },
                                      ...(fragilityResult.components.tank_ds1 ? [{
                                        label: t('networkView.seriesTankDs1'),
                                        data: fragilityResult.components.tank_ds1.probability,
                                        borderColor: 'rgb(37, 99, 235)',
                                        borderWidth: 2, pointRadius: 0, tension: 0.3,
                                      }] : []),
                                      ...(fragilityResult.components.tank_ds2 ? [{
                                        label: t('networkView.seriesTankDs2'),
                                        data: fragilityResult.components.tank_ds2.probability,
                                        borderColor: 'rgb(37, 99, 235)',
                                        borderDash: [4, 3],
                                        borderWidth: 2, pointRadius: 0, tension: 0.3,
                                      }] : []),
                                      ...(fragilityResult.components.pump_ds ? [{
                                        label: t('networkView.seriesPump'),
                                        data: fragilityResult.components.pump_ds.probability,
                                        borderColor: 'rgb(22, 163, 74)',
                                        borderWidth: 2, pointRadius: 0, tension: 0.3,
                                      }] : []),
                                    ],
                                  }}
                                  options={{
                                    responsive: true,
                                    maintainAspectRatio: false,
                                    animation: { duration: 0 },
                                    plugins: {
                                      legend: { display: true, position: 'bottom', labels: { boxWidth: 8, font: { size: 9 } } },
                                    },
                                    scales: {
                                      x: { title: { display: true, text: 'PGA (g)', font: { size: 9 } }, ticks: { maxTicksLimit: 6, font: { size: 9 } } },
                                      y: { min: 0, max: 1, title: { display: true, text: t('networkView.probExceed'), font: { size: 9 } }, ticks: { font: { size: 9 } } },
                                    },
                                  }}
                                />
                              </div>
                              <div className="text-[10px] text-muted-foreground">
                                {t('networkView.userCoefficients')}
                              </div>
                            </div>
                          )}
                          {/**
                            * Tabla por diámetros (#94, exigencia de alta prioridad).
                            *
                            * El Dr. Mora pidió que el daño se pueda costear, y para eso
                            * no basta el total: hace falta saber cuántas tuberías y
                            * cuántos kilómetros caen en cada diámetro, porque el precio
                            * de reparación va por diámetro. Se agrupa por el diámetro
                            * que el .inp declara en [PIPES], así que no hay que inferir
                            * el material.
                            *
                            * Las dos columnas no son redundantes: en Net3 hay dos
                            * diámetros con una sola tubería cada uno, de 4,33 km y de
                            * 0,24 km. Por recuento pesan igual; por longitud, 18 veces
                            * distinto.
                            */}
                          {fragilityResult.by_diameter?.length > 0 && (
                            <div className="space-y-1 pt-1 border-t">
                              <div className="flex items-center gap-2">
                                <span className="text-[11px] font-medium">
                                  {fragilityResult.intensity_unit === 'g'
                                    ? t('networkView.byDiameterPga')
                                    : fragilityResult.intensity_unit === 'MMI'
                                      ? t('networkView.byDiameterMmi')
                                      : t('networkView.byDiameterPgv')}
                                </span>
                                <select
                                  className="text-[11px] border rounded px-1 py-0.5 bg-background"
                                  value={fragilityIdx}
                                  onChange={(e) => setFragilityIdx(Number(e.target.value))}
                                >
                                  {fragilityResult.intensities.map((v: number, i: number) => (
                                    <option key={i} value={i}>
                                      {fragilityResult.intensity_unit === 'MMI'
                                        ? `${aRomano(v)} · ${v.toFixed(1)}`
                                          + ((fragilityResult.pgv_equivalent_cm_s?.[i] as number | undefined) != null
                                            ? ` (≈ ${(fragilityResult.pgv_equivalent_cm_s[i] as number).toFixed(0)} cm/s)`
                                            : '')
                                        : `${v.toFixed(fragilityResult.intensity_unit === 'g' ? 2 : 0)} ${fragilityResult.intensity_unit}`}
                                    </option>
                                  ))}
                                </select>
                                <span className="text-[11px] text-muted-foreground">
                                  ({(fragilityResult.pipe_failure_probability[fragilityIdx] * 100).toFixed(1)} %)
                                </span>
                              </div>
                              <div className="overflow-x-auto">
                                <table className="w-full text-[10px] tabular-nums">
                                  <thead className="text-muted-foreground">
                                    <tr>
                                      <th className="text-left font-medium py-0.5">{t('networkView.colDiameter')}</th>
                                      <th className="text-right font-medium py-0.5">{t('networkView.pipes')}</th>
                                      <th className="text-right font-medium py-0.5">{t('networkView.colLength')}</th>
                                      <th className="text-right font-medium py-0.5">{t('networkView.colAffected')}</th>
                                      <th className="text-right font-medium py-0.5">{t('networkView.colAffectedKm')}</th>
                                    </tr>
                                  </thead>
                                  <tbody>
                                    {fragilityResult.by_diameter.map((g: any) => (
                                      <tr key={g.diameter_mm} className="border-t border-border/40">
                                        <td className="py-0.5">{g.diameter_mm.toFixed(1)}</td>
                                        <td className="text-right py-0.5">{g.pipe_count}</td>
                                        <td className="text-right py-0.5">{g.length_km.toFixed(2)}</td>
                                        <td className="text-right py-0.5">{g.affected_pipes[fragilityIdx]?.toFixed(1)}</td>
                                        <td className="text-right py-0.5">{g.affected_length_km[fragilityIdx]?.toFixed(2)}</td>
                                      </tr>
                                    ))}
                                    <tr className="border-t font-medium">
                                      <td className="py-0.5">{t('networkView.colTotal')}</td>
                                      <td className="text-right py-0.5">{fragilityResult.pipe_count}</td>
                                      <td className="text-right py-0.5">{fragilityResult.total_length_km.toFixed(2)}</td>
                                      <td className="text-right py-0.5">
                                        {fragilityResult.expected_failed_pipes[fragilityIdx]?.toFixed(1)}
                                      </td>
                                      <td className="text-right py-0.5">
                                        {(fragilityResult.pipe_failure_probability[fragilityIdx] * fragilityResult.total_length_km).toFixed(2)}
                                      </td>
                                    </tr>
                                  </tbody>
                                </table>
                              </div>
                            </div>
                          )}
                          <div className="text-[10px] text-muted-foreground italic space-y-1">
                            {fragilityResult.methodology_keys?.map((clave: string) => (
                              <p key={clave}>
                                {t(`networkView.${clave}`, {
                                  // Nombres de norma: no se traducen, se eligen.
                                  modelo: fragilityResult.damage_model === 'ALA_2001'
                                    ? 'ALA (2001)'
                                    : 'FEMA/HAZUS-MH (2003)',
                                  medianaPgv: fragilityResult.median_pgv?.toFixed(1),
                                  medianaPga: fragilityResult.median?.toFixed(3),
                                  medianaMmi: fragilityResult.median?.toFixed(1),
                                  alfa: fragilityResult.alpha_cm_s_per_g?.toFixed(0),
                                  suelo: fragilityResult.soil_class === 'rock'
                                    ? t('networkView.soilRockShort')
                                    : fragilityResult.soil_class === 'soft_soil'
                                      ? t('networkView.soilSoftShort')
                                      : t('networkView.soilStiffShort'),
                                })}
                              </p>
                            ))}
                          </div>
                          <Button size="sm" className="w-full mt-2" onClick={handleExportFragilityCSV}>
                            <Download className="h-3 w-3 mr-2" /> {t('networkView.exportCsv')}
                          </Button>
                        </CardContent>
                      </Card>
                    )}
                  </div>
                </div>
              </TabsContent>

              {/* LAYERS / VIEW SETTINGS TAB */}

            </div>
          </Tabs>
        </div >

        {/* Main Content - The Map */}
        {/* min-w-0: sin él, el ancho mínimo del visor empujaba el panel derecho
            y su interruptor fuera de la ventana por debajo de ~1400 px. */}
        < div className="flex-1 h-full min-w-0 relative font-sans" >
          {/* Sidebar Toggle Button */}
          < button
            onClick={() => setIsLeftSidebarCollapsed(!isLeftSidebarCollapsed)}
            className="absolute left-0 top-4 z-20 bg-card text-foreground p-1 rounded-r-md border-r border-y border-border hover:bg-muted shadow-md flex items-center justify-center w-6 h-8"
            title={isLeftSidebarCollapsed ? t('networkView.mostrarPanelSimulacion') : t('networkView.ocultarPanelSimulacion')}
            aria-label={isLeftSidebarCollapsed ? t('networkView.mostrarPanelSimulacion') : t('networkView.ocultarPanelSimulacion')}
          >
            {isLeftSidebarCollapsed ? ">>" : "<<"}
          </button >
          <WNTRAdvancedMapViewer
            networkId={redGuardadaId}
            networkFilePath={loadedNetworkPath}
            networkData={networkData}
            simulationResults={simulationResults?.hydraulic?.data}
            highlightedNodes={highlightedComponents}
            onDataLoaded={setNetworkData}
            onSimulationCompleted={(res: any) => setSimulationResults(prev => ({ ...prev, hydraulic: { success: true, data: res } }))}
          />
        </div >
      </div >
    );
  };

  return (
    <div className="w-full h-full bg-background text-foreground overflow-hidden">
      {renderDashboard()}
      {verInstantaneas && currentProject && (
        <InstantaneasProyecto
          abierto
          onCerrar={() => setVerInstantaneas(false)}
          projectId={currentProject.id}
          nombreProyecto={currentProject.name}
          onRestaurado={async () => {
            setVerInstantaneas(false);
            await refreshActiveNetworks();
            if (redGuardadaId) {
              const res = await window.electronAPI.networkRepository.load(redGuardadaId);
              if (res?.success) {
                setNetworkData(res.data);
                setLoadedNetworkPath(res.filePath ?? null);
              }
            }
          }}
        />
      )}
      {historialDe && (
        <HistorialRed
          abierto
          onCerrar={() => setHistorialDe(null)}
          networkId={historialDe.id}
          nombreRed={historialDe.nombre}
          onRestaurada={async () => {
            const res = await window.electronAPI.networkRepository.load(historialDe.id);
            if (res?.success) {
              setNetworkData(res.data);
              setLoadedNetworkPath(res.filePath ?? null);
              if (res.filePath) {
                try {
                  const carga = await window.electronAPI.wntr.loadINPFromPath(res.filePath);
                  if (!carga?.success) {
                    setError(carga?.error || t('messages.restoredNotSim'));
                  }
                } catch (err) {
                  logger.warn('No se pudo recargar el .inp restaurado:', err);
                  setError(t('messages.restoredNotSim'));
                }
              }
            }
            await refreshActiveNetworks();
          }}
        />
      )}
    </div>
  );
};