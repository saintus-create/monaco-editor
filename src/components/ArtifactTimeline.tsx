import React, { useMemo } from 'react';
import { Grid, Card } from '@shadcn/ui';

const ArtifactTimeline = ({ artifacts, agents }) => {
	// Memoize artifact list for rendering
	const memoizedArtifacts = useMemo(() => artifacts, [artifacts]);
	const memoizedAgents = useMemo(() => agents, [agents]);

	return (
		<div className="shadcn-container">
			<Text size="xl" className="shadcn-text">Artifact Timeline</Text>
			<Grid cols={3} className="shadcn-grid">
				{memoizedArtifacts.map(artifact => (
					<Card key={artifact.id} className="shadcn-card">
						<Text size="sm" className="shadcn-text"> {artifact.type} </Text>
						<pre className="shadcn-text-gray-700">
							{artifact.content || 'No content'}
							{artifact.agents && artifact.agents.length > 0 &&
								`Assigned to: ${artifact.agents.map(a => memoizedAgents.find(agent => agent.id === a).name).join(', ')}`}
						</pre>
					</Card>
				))}
			</Grid>
		</div>
	);
};

export default ArtifactTimeline;
