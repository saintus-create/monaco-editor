import React, { useState, useEffect } from 'react';

const AgentLogs = () => {
	const [logs, setLogs] = useState([]);

	useEffect(() => {
		// ...existing code to fetch logs from backend...
		// Simulate log data
		setLogs([
			{ agentId: 1, timestamp: '2023-09-01T10:00:00Z', action: 'task_started', details: 'Processing task A' },
			{ agentId: 2, timestamp: '2023-09-01T10:05:00Z', action: 'task_completed', details: 'Delivered artifact B' }
		]);
	}, []);

	return (
		<div className="agent-logs">
			<h2>Audit Logs</h2>
			<table>
				<thead><tr><th>Agent ID</th><th>Time</th><th>Action</th><th>Details</th></tr></thead>
				<tbody>
					{logs.map(log => (
						<tr key={log.agentId}>
							<td>{log.agentId}</td>
							<td>{new Date(log.timestamp).toLocaleString()}</td>
							<td>{log.action}</td>
							<td>{log.details}</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
};

export default AgentLogs;
