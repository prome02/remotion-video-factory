import {Composition, registerRoot} from 'remotion';
import {LessonStudio} from './LessonStudio';

// 讀取 JSON 並算出總長度
const storyboard: any = require('../public/lesson-storyboard.json');
const totalFrames = storyboard.scenes.reduce((acc: number, scene: any) => acc + scene.durationInFrames, 0);

export const RemotionRoot: React.FC = () => {
	return (
		<>
			<Composition
				id="Lesson"
				component={LessonStudio}
				durationInFrames={totalFrames || 100}
				fps={30}
				width={1920}
				height={1080}
			/>
		</>
	);
};

registerRoot(RemotionRoot);
