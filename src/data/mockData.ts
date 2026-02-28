export const dashboardStats = [
  { id: 1, label: 'Total Projects', value: '24', change: '+12%', trend: 'up' },
  { id: 2, label: 'Active Tasks', value: '156', change: '+8%', trend: 'up' },
  { id: 3, label: 'Completed', value: '89', change: '+23%', trend: 'up' },
  { id: 4, label: 'Pending', value: '12', change: '-5%', trend: 'down' },
];

export const recentActivities = [
  { id: 1, title: 'Project Alpha Updated', time: '2 hours ago', type: 'update' },
  { id: 2, title: 'New Task Assigned', time: '4 hours ago', type: 'task' },
  { id: 3, title: 'Meeting Scheduled', time: '6 hours ago', type: 'event' },
  { id: 4, title: 'Report Generated', time: '1 day ago', type: 'report' },
  { id: 5, title: 'Team Member Added', time: '2 days ago', type: 'team' },
];

export const workflows = [
  {
    id: 1,
    name: 'Design Review Process',
    status: 'active',
    progress: 75,
    steps: [
      { id: 1, name: 'Initial Draft', status: 'completed' },
      { id: 2, name: 'Peer Review', status: 'completed' },
      { id: 3, name: 'Manager Approval', status: 'in-progress' },
      { id: 4, name: 'Final Sign-off', status: 'pending' },
    ],
  },
  {
    id: 2,
    name: 'Content Creation Flow',
    status: 'active',
    progress: 45,
    steps: [
      { id: 1, name: 'Research', status: 'completed' },
      { id: 2, name: 'Draft Writing', status: 'in-progress' },
      { id: 3, name: 'Editing', status: 'pending' },
      { id: 4, name: 'Publishing', status: 'pending' },
    ],
  },
  {
    id: 3,
    name: 'Product Launch',
    status: 'pending',
    progress: 20,
    steps: [
      { id: 1, name: 'Planning', status: 'completed' },
      { id: 2, name: 'Development', status: 'pending' },
      { id: 3, name: 'Testing', status: 'pending' },
      { id: 4, name: 'Release', status: 'pending' },
    ],
  },
];
