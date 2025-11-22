import { useCallback, useMemo } from 'react';
import {
  ReactFlow,
  type Node,
  type Edge,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  type Connection,
  MarkerType,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { useNavigate } from 'react-router-dom';
import { useAppSelector } from '../hooks';

const FlowchartPage = () => {
  const navigate = useNavigate();
  const { profile } = useAppSelector((state) => state.user);

  const age = profile?.personal.age || 35;
  const hasWill = profile?.currentCoverage.estatePlanning.hasWill || false;
  const hasTrust = profile?.currentCoverage.estatePlanning.hasTrust || false;
  const hasLifeInsurance = profile?.currentCoverage.lifeInsurance.hasCoverage || false;

  // Define initial nodes based on user profile
  const initialNodes: Node[] = useMemo(() => [
    {
      id: '1',
      type: 'input',
      data: { label: '🎯 Start Your Retirement Planning Journey' },
      position: { x: 400, y: 0 },
      style: { background: '#0ea5e9', color: 'white', fontWeight: 'bold', padding: '20px', borderRadius: '10px' },
    },
    {
      id: '2',
      data: { label: `📊 Your Age: ${age} years` },
      position: { x: 400, y: 100 },
      style: { background: '#e0f2fe', padding: '15px', borderRadius: '8px' },
    },
    {
      id: '3',
      data: { label: '🛡️ Life Insurance Assessment' },
      position: { x: 100, y: 200 },
      style: { background: hasLifeInsurance ? '#86efac' : '#fecaca', padding: '15px', borderRadius: '8px', cursor: 'pointer' },
    },
    {
      id: '4',
      data: { label: '💰 Annuities & Income Planning' },
      position: { x: 350, y: 200 },
      style: { background: '#fde68a', padding: '15px', borderRadius: '8px', cursor: 'pointer' },
    },
    {
      id: '5',
      data: { label: '📜 Will Preparation' },
      position: { x: 600, y: 200 },
      style: { background: hasWill ? '#86efac' : '#fecaca', padding: '15px', borderRadius: '8px', cursor: 'pointer' },
    },
    {
      id: '6',
      data: { label: '🏛️ Trust Planning' },
      position: { x: 850, y: 200 },
      style: { background: hasTrust ? '#86efac' : '#fecaca', padding: '15px', borderRadius: '8px', cursor: 'pointer' },
    },
    {
      id: '7',
      data: { label: age < 40 ? '✅ Priority: Income Protection' : age < 60 ? '✅ Priority: Wealth Building & Protection' : '✅ Priority: Estate & Legacy Planning' },
      position: { x: 400, y: 320 },
      style: { background: '#c084fc', color: 'white', fontWeight: 'bold', padding: '15px', borderRadius: '8px' },
    },
    {
      id: '8',
      type: 'output',
      data: { label: '🎉 View Your Personalized Recommendations' },
      position: { x: 400, y: 440 },
      style: { background: '#10b981', color: 'white', fontWeight: 'bold', padding: '20px', borderRadius: '10px', cursor: 'pointer' },
    },
  ], [age, hasWill, hasTrust, hasLifeInsurance]);

  const initialEdges: Edge[] = useMemo(() => [
    { id: 'e1-2', source: '1', target: '2', animated: true, markerEnd: { type: MarkerType.ArrowClosed } },
    { id: 'e2-3', source: '2', target: '3', markerEnd: { type: MarkerType.ArrowClosed } },
    { id: 'e2-4', source: '2', target: '4', markerEnd: { type: MarkerType.ArrowClosed } },
    { id: 'e2-5', source: '2', target: '5', markerEnd: { type: MarkerType.ArrowClosed } },
    { id: 'e2-6', source: '2', target: '6', markerEnd: { type: MarkerType.ArrowClosed } },
    { id: 'e3-7', source: '3', target: '7', markerEnd: { type: MarkerType.ArrowClosed } },
    { id: 'e4-7', source: '4', target: '7', markerEnd: { type: MarkerType.ArrowClosed } },
    { id: 'e5-7', source: '5', target: '7', markerEnd: { type: MarkerType.ArrowClosed } },
    { id: 'e6-7', source: '6', target: '7', markerEnd: { type: MarkerType.ArrowClosed } },
    { id: 'e7-8', source: '7', target: '8', animated: true, markerEnd: { type: MarkerType.ArrowClosed } },
  ], []);

  const [nodes, , onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  const onNodeClick = useCallback((_: React.MouseEvent, node: Node) => {
    if (node.id === '3') navigate('/life-insurance');
    if (node.id === '4') navigate('/annuities');
    if (node.id === '5') navigate('/wills');
    if (node.id === '6') navigate('/trusts');
    if (node.id === '8') navigate('/recommendations');
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold mb-4">Interactive Retirement Planning Flowchart</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Click on any module to explore detailed planning options. Your personalized journey is mapped below based on your profile.
          </p>
        </div>

        {!profile && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-8 max-w-2xl mx-auto">
            <p className="text-yellow-800">
              Complete the <a href="/onboarding" className="underline font-semibold">onboarding assessment</a> to see a personalized flowchart tailored to your situation.
            </p>
          </div>
        )}

        <div className="card p-0 overflow-hidden" style={{ height: '600px' }}>
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onNodeClick={onNodeClick}
            fitView
            attributionPosition="bottom-left"
          >
            <Background />
            <Controls />
          </ReactFlow>
        </div>

        <div className="mt-8 grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <div className="card bg-blue-50 border-blue-200">
            <h3 className="font-semibold mb-2">🟢 Green Nodes</h3>
            <p className="text-sm text-gray-700">
              You already have coverage in this area. Review to ensure it's adequate for your current needs.
            </p>
          </div>
          <div className="card bg-red-50 border-red-200">
            <h3 className="font-semibold mb-2">🔴 Red Nodes</h3>
            <p className="text-sm text-gray-700">
              Action needed! These are areas where you currently lack coverage or documentation.
            </p>
          </div>
          <div className="card bg-yellow-50 border-yellow-200">
            <h3 className="font-semibold mb-2">🟡 Yellow Nodes</h3>
            <p className="text-sm text-gray-700">
              Income planning opportunities to secure your retirement lifestyle.
            </p>
          </div>
          <div className="card bg-purple-50 border-purple-200">
            <h3 className="font-semibold mb-2">🟣 Purple Nodes</h3>
            <p className="text-sm text-gray-700">
              Your age-based priority focus areas for maximum impact.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlowchartPage;
