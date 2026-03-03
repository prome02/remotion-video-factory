import React from 'react';
import {
	AbsoluteFill,
	useVideoConfig,
	useCurrentFrame,
	Series,
	StaticFile,
	Audio,
} from 'remotion';

// 定義 Storyboard 結構 (與 JSON 對應)
interface Scene {
	type: string;
	content: any;
	durationInFrames: number;
	audioPath?: string;
}

interface Storyboard {
	scenes: Scene[];
}

// 載入 JSON
const storyboard: Storyboard = require('../public/lesson-storyboard.json');

// 各個場景組件
const TitleScene: React.FC<{content: any}> = ({content}) => (
	<AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', backgroundColor: '#1a1a1a', color: 'white'}}>
		<h1 style={{fontSize: 100}}>{content.title}</h1>
		<p style={{fontSize: 50, color: '#aaa'}}>{content.subtitle}</p>
	</AbsoluteFill>
);

const SectionScene: React.FC<{content: any}> = ({content}) => (
	<AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', backgroundColor: '#2a2a2a', color: '#00d1b2'}}>
		<h1 style={{fontSize: 80}}>{content.title}</h1>
		<p style={{fontSize: 40, color: 'white'}}>{content.description}</p>
	</AbsoluteFill>
);

const BulletsScene: React.FC<{content: any}> = ({content}) => (
	<AbsoluteFill style={{padding: 100, backgroundColor: '#1a1a1a', color: 'white'}}>
		<ul style={{fontSize: 60, lineHeight: 1.5}}>
			{content.items.map((item: string, i: number) => (
				<li key={i}>• {item}</li>
			))}
		</ul>
	</AbsoluteFill>
);

const CodeScene: React.FC<{content: any}> = ({content}) => (
	<AbsoluteFill style={{padding: 80, backgroundColor: '#000', color: '#66ff66'}}>
		<div style={{fontSize: 30, marginBottom: 20, color: '#aaa'}}>{content.language}</div>
		<pre style={{fontSize: 50, fontFamily: 'monospace'}}>{content.code}</pre>
	</AbsoluteFill>
);

const CTAScene: React.FC<{content: any}> = ({content}) => (
	<AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', backgroundColor: '#333', color: 'white'}}>
		<h1 style={{fontSize: 80, color: '#ffdd57'}}>{content.text}</h1>
		<p style={{fontSize: 40}}>{content.url}</p>
	</AbsoluteFill>
);

export const LessonStudio: React.FC = () => {
	const {fps} = useVideoConfig();

	return (
		<AbsoluteFill style={{backgroundColor: 'black'}}>
			<Series>
				{storyboard.scenes.map((scene, index) => (
					<Series.Sequence
						key={index}
						durationInFrames={scene.durationInFrames}
					>
						{scene.type === 'title' && <TitleScene content={scene.content} />}
						{scene.type === 'section' && <SectionScene content={scene.content} />}
						{scene.type === 'bullet-points' && <BulletsScene content={scene.content} />}
						{scene.type === 'code-editor' && <CodeScene content={scene.content} />}
						{scene.type === 'cta' && <CTAScene content={scene.content} />}
						{/* 音樂/音效邏輯 (如果 audioPath 存在即便渲染) */}
						{scene.audioPath && (
							<Audio src={StaticFile(scene.audioPath)} />
						)}
					</Series.Sequence>
				))}
			</Series>
		</AbsoluteFill>
	);
};
