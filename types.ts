export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
  isError?: boolean;
}

export interface IrisParams {
  outerDiameter: number; // The diameter of the mechanism housing
  apertureDiameter: number; // The current opening size
  maxAperture: number; // Fully open size (coil size + clearance)
  minAperture: number; // Fully closed size (or minimal bundle size)
  leafCount: number; // Number of blades
}

export enum AppTab {
  DASHBOARD = 'DASHBOARD',
  SIMULATOR = 'SIMULATOR',
  ASSISTANT = 'ASSISTANT',
  VISUALIZER = 'VISUALIZER',
}
