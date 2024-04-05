import { GarmentInstructions, VideoStepInstructions } from './garmentInstructions';

const VideoStepsMock1: VideoStepInstructions = {
    index: 1,
    isStepCompleted: false,
    text: 'Thread one thread through the machine as you normally would, pull in through the left needle \n thread the second thread from a bobbin as you normally would, but don’t pull in thorough the top hook of the needles, pull through the right needle',
    title: 'Thread the twin needle',
    videoSrc: '/placeholderVideo.mp4',
};

const VideoStepsMock2: VideoStepInstructions = {
    index: 2,
    isStepCompleted: false,
    text: '22222 the second thread from a bobbin as you normally would, but don’t pull in thorough the top hook of the needles, \n pull through the right needle',
    title: '2Thread the twin needle',
    videoSrc: '/placeholderVideo.mp4',
};
const VideoStepsMock3: VideoStepInstructions = {
    index: 3,
    isStepCompleted: false,
    text: '3333333 the second thread from a bobbin as you normally would, but don’t \n pull in 33333, through the right needle',
    title: 'Thread the twin needle',
    videoSrc: '/placeholderVideo.mp4',
};
const VideoStepsMock4: VideoStepInstructions = {
    index: 4,
    isStepCompleted: false,
    text: '44444 the second thread from a bobbin as you \n normally would, 444444 pull through the right needle',
    title: 'Thread the twin needle',
    videoSrc: '/placeholderVideo.mp4',
};

export const GarmentInstructionsMock: GarmentInstructions = {
    garmentId: '',
    password: '',
    videos: [VideoStepsMock1, VideoStepsMock2, VideoStepsMock3, VideoStepsMock4],
};
