export interface GarmentInstructions {
    garmentId: string;
    password: string;
    videos: VideoStepInstructions[];
}

export interface VideoStepInstructions {
    index: number;
    title: string;
    isStepCompleted: boolean;
    text: string;
    videoSrc: string;
}
