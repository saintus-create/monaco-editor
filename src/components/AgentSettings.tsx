import React, { useState } from 'react';

const availableLLMs = [
	{ name: 'Llama 3', version: '3.0' },
	{ name: 'Mistral', version: '1.0' }
];

const AgentSettings = () => {
	const [rules, setRules] = useState({
		maxBudget: 1000,
		allowedTools: ['tool1', 'tool2'],
		modelWeights: { base: 0.5, fineTuned: 0.5 },
		allowedLLMs: ['Llama 3', 'Mistral']
	});
	const [agents, setAgents] = useState([
		{ id: 1, name: 'Agent A', capabilities: ['code', 'design'] },
		{ id: 2, name: 'Agent B', capabilities: ['testing', 'documentation'] }
	]);

	const handleRuleChange = (key: string, value: any) => {
		setRules(prev => ({ ...prev, [key]: value }));
	};

	const handleLLMChange = (llmName: string, enabled: boolean) => {
		setRules(prev => ({
			...prev,
			allowedLLMs: enabled
				? [...prev.allowedLLMs, llmName]
				: prev.allowedLLMs.filter(name => name !== llmName)
		}));
	};

	const handleAgentUpdate = (agentId: number, updatedAgent: any) => {
		setAgents(prev => prev.map(a =>
			a.id === agentId ? updatedAgent : a
		));
	};

	return (
		<div className="agent-settings">
			<h2>Agent Rules</h2>
			<div>
				<label>Max Budget: <input type="number" value={rules.maxBudget} onChange={e => handleRuleChange('maxBudget', e.target.value)} /></label>
			</div>
			<div>
				<label>Allowed Tools:
					<input type="text" value={rules.allowedTools.join(', ')} onChange={e => handleRuleChange('allowedTools', e.target.value.split(', '))} />
				</label>
			</div>
			<div>
				<label>Model Weights:
					<input type="number" value={rules.modelWeights.base} onChange={e => handleRuleChange('modelWeights.base', e.target.value)} />
					<input type="number" value={rules.modelWeights.fineTuned} onChange={e => handleRuleChange('modelWeights.fineTuned', e.target.value)} />
				</label>
			</div>

			<h3>Allowed LLMs</h3>
			<ul>
				{availableLLMs.map(llm => (
					<li key={llm.name}>
						<input
							type="checkbox"
							checked={rules.allowedLLMs.includes(llm.name)}
							onChange={e => handleLLMChange(llm.name, e.target.checked)}
						/>
						{llm.name} ({llm.version})
					</li>
				))}
			</ul>

			<h3>Agent Configuration</h3>
			{agents.map(agent => (
				<div key={agent.id} className="agent-card">
					<h4>{agent.name}</h4>
					<p>Capabilities: {agent.capabilities.join(', ')}</p>
					<button onClick={() => handleAgentUpdate(agent.id, { ...agent, capabilities: ['new', 'capability'] })}>
						Add Capability
					</button>
				</div>
			))}
		</div>
	);
};

export default AgentSettings;
