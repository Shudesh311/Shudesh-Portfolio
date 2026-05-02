// types/three-vrm.d.ts
declare module '@pixiv/three-vrm' {
  import { Object3D, Scene } from 'three';

  export class VRM {
    scene: Scene;
    humanoid: any;
    blendShapeProxy: any;
    // minimal API used by the demo
  }

  export const VRMUtils: {
    rotateVRM0: (vrm: VRM) => void;
  };

  export class VRMLoader {
    constructor();
    load: (
      url: string,
      onLoad: (vrm: VRM) => void,
      onProgress?: (event: ProgressEvent<EventTarget> | ProgressEvent<any>) => void,
      onError?: (error: ErrorEvent | Error) => void
    ) => void;
  }

  export class VRMLoaderPlugin {
    name: string;
    constructor(parser: any);
  }

  export default VRM;
}
