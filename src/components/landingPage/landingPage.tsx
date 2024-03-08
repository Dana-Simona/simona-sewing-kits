import TopLeftVideoStepBg from './videoStepBackground/topLeft';
import BottomLeftVideoStepBg from './videoStepBackground/bottomLeft';
import VideoStepBackground from './videoStepBackground';
import TopRightVideoStepBg from './videoStepBackground/topRight';
import BottomRightVideoStepBg from './videoStepBackground/bottomRight';
import EdgeVideoStepBg from './videoStepBackground/edge';

const placeholderText =
    'Thread the twin needle: thread one thread through the machine as you normally would, pull in through the left needle thread the second thread from a bobbin as you normally would, but don’t pull in thorough the top hook of the needles, pull through the right needle';

export const bgClassName = 'absolute'; //TODO: rm and replace

const LandingPage: React.FC = () => {
    return (
        <div className='w-[100vw] h-[100vh] flex justify-center items-center'>
            <div className='flex h-[100vh] overflow-hidden'>
                <div className='w-[100vw]'>
                    <TopLeftVideoStepBg />
                    <BottomLeftVideoStepBg />
                </div>
                <div className='w-[100vw]'>
                    <TopRightVideoStepBg />
                    <BottomRightVideoStepBg />
                </div>
                <EdgeVideoStepBg className={`${bgClassName} top-0 w-full`} />
                <EdgeVideoStepBg className={`${bgClassName} bottom-0 w-full`} />
                <EdgeVideoStepBg className={`${bgClassName} left-[4.3rem] top-[5vh] rotate-90 origin-bottom-left w-[90vh]`} />
                <EdgeVideoStepBg className={`${bgClassName} right-0 origin-bottom-right -rotate-90 w-[90vh]`} />
            </div>
            {/* <div className='bg-slate-700 absolute w-[20vw] h-[20vh] left-10 '></div> */}
        </div>
    );
};

export default LandingPage;
