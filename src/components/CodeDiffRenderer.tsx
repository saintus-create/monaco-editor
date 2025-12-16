import React from 'react';
import { Code, Text } from '@shadcn/ui';

const CodeDiffRenderer = ({ diff, onApprove, onReject }) => {
	if (!diff) {
		return <div>No code diff available for review</div>;
	}

	return (
		<div className="shadcn-container">
			<Text size="xl" className="shadcn-text">
				Proposed Changes
			</Text>
			<Code language="typescript" className="shadcn-code">
				{diff}
			</Code>

			<div className="shadcn-grid">
				<Button onClick={() => onApprove(diff)} className="shadcn-button">
					Approve Changes
				</Button>
				<Button onClick={() => onReject(diff)} className="shadcn-button">
					Reject Changes
				</Button>
			</div>
		</div>
	);
};

export default CodeDiffRenderer;
