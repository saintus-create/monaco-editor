import React from 'react';

const ArtifactPreview = ({ type, content, onClick }) => {
	return (
		<div className={`artifact-preview ${type}`} onClick={onClick}>
			{type === 'screenshot' && <img src={content} alt="Preview" />}
			{type === 'log' && <pre>{content}</pre>}
			{type === 'plan' && <div>{content}</div>}
		</div>
	);
};

export default ArtifactPreview;
