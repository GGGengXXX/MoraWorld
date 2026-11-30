// Set to "" when publishing alongside the original MoraWorld media directories.
export const MEDIA_BASE = '';

export const chapters = [
  {id: 'top', label: 'Overview', title: 'An interactive world model for robot learning'},
  {id: 'data', label: 'Data', title: 'What it learned from'},
  {id: 'bring', label: 'Control', title: 'Bring anything'},
  {id: 'stay', label: 'Continuity', title: 'Stay in it'},
  {id: 'back', label: 'Robots', title: 'Real2Sim2Real'},
  {id: 'how', label: 'Architecture', title: 'H3 Diffusion Transformer'}
];

export const contentsLinks = {
  top: [['take','Watch overview'],['overview','Core capabilities']],
  data: [['method-training','Training mix'],['data-white-clay','White clay'],['data-memory','Memory']],
  bring: [['visual-control','Visual control'],['embodiment-showcase','Embodiments'],['mobile-showcase','Mobile manipulation']],
  stay: [['memory-demo','Viewpoint memory'],['real-time','VR control'],['long-horizon','Long rollouts']],
  back: [['omp-introduction','Reconstruction'],['method-hardware','Real-robot trials'],['policy-curves','Policy evaluation']],
  how: [['method-next-chunk','Core principles'],['cite','Cite']]
};
