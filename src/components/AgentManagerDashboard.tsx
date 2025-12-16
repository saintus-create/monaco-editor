import React, { useState, useEffect, useMemo } from 'react';

const AgentManagerDashboard = () => {
	const [agents, setAgents] = useState([]);
	const [tasks, setTasks] = useState([]);
	const [availableLLMs, setAvailableLLMs] = useState([]);

	// Memoize agent list for rendering
	const memoizedAgents = useMemo(() => agents, [agents]);

	useEffect(() => {
		// Simulate fast data fetching with caching
		const cachedAgents = JSON.parse(localStorage.getItem('agents') || '[]');
		const cachedTasks = JSON.parse(localStorage.getItem('tasks') || '[]');
		const cachedLLMs = JSON.parse(localStorage.getItem('availableLLMs') || '[]');

		setAgents(cachedAgents);
		setTasks(cachedTasks);
		setAvailableLLMs(cachedLLMs);

		// Simulate background update (replace with real API call)
		setTimeout(() => {
			// Update cache and state
			localStorage.setItem('agents', JSON.stringify(agents));
			localStorage.setItem('tasks', JSON.stringify(tasks));
			localStorage.setItem('availableLLMs', JSON.stringify(availableLLMs));
		}, 500);
	}, []);

	// Memoize task list for rendering
	const memoizedTasks = useMemo(() => tasks, [tasks]);

	return (
		<div className="agent-dashboard">
			<h2>Agent Capacity</h2>
			<p>Total Agents: {capacityData.totalAgents}</p>
			<p>Available: {capacityData.available}</p>
			<ul>
				{agents.map(agent => (
					<li key={agent.id}>
						{agent.id} - {agent.status} (Load: {agent.load.toFixed(1)})
					</li>
				))}
			</ul>

			<h3>Available LLMs</h3>
			<ul>
				{availableLLMs.map(llm => (
					<li key={llm.name}>
						{llm.name} ({llm.version}) - {llm.status}
					</li>
				))}
			</ul>

			<h3>Multi-Agent Workflow</h3>
			<div className="agent-list">
				{memoizedAgents.map(agent => (
					<div key={agent.id} className="agent-card">
						<h4>{agent.name}</h4>
						<p>Status: {agent.status}</p>
						<ul>
							{agent.assignedTasks.map(task => (
								<li key={task.id}>{task.name}</li>
							))}
						</ul>
					</div>
				))}
			</div>

			<h3>Task Queue</h3>
			<ul>
				{memoizedTasks.map(task => (
					<li key={task.id}>
						{task.name} - Status: {task.status}
						{task.agents.length > 0 && <span>Assigned to: {task.agents.map(a => memoizedAgents.find(a => a.id === a).name).join(', ')}</span>}
					</li>
				))}
			</ul>
		</div>
	);
};

export default AgentManagerDashboard;
