import React, { useState, useMemo } from 'react';
import { Button, Card, Grid, Text, Input } from '@shadcn/ui';
import { commitChanges, pushChanges } from '../utils/git';

const MissionControl = () => {
	const [currentTask, setCurrentTask] = useState(null);
	const [agents, setAgents] = useState([]);
	const [commitMessage, setCommitMessage] = useState('');

	// Memoize agent list to prevent unnecessary re-renders
	const memoizedAgents = useMemo(() => agents, [agents]);

	const dispatchTask = async (description: string, assignedAgentIds: number[]) => {
		try {
			// Simulate fast task assignment
			const taskId = Date.now();
			setCurrentTask({
				id: taskId,
				description,
				assignedAgents: assignedAgentIds
			});

			// Batch update agents with memoized list
			setAgents(prev => prev.map(a =>
				a.id === assignedAgentIds[0] ? { ...a, assignedTasks: [...a.assignedTasks, { id: taskId, name: description }] } : a
			));
		} catch (error) {
			console.error('Task assignment failed:', error);
			alert('Failed to assign task. Please try again.');
		}
	};

	const handleCommit = async () => {
		if (!commitMessage.trim()) {
			alert('Please enter a commit message');
			return;
		}
		try {
			await commitChanges(commitMessage);
			setCommitMessage('');
			alert('Changes committed successfully');
		} catch (error) {
			alert('Commit failed: ' + error.message);
		}
	};

	const handlePush = async () => {
		if (!currentTask?.assignedAgents.length) {
			alert('No task assigned to commit');
			return;
		}
		try {
			await pushChanges();
			alert('Changes pushed successfully');
		} catch (error) {
			alert('Push failed: ' + error.message);
		}
	};

	return (
		<div className="shadcn-container">
			<Text size="xl">Artifacts Dashboard</Text>

			{currentTask && (
				<Card>
					<Text size="lg">Current Task: {currentTask.description}</Text>
					<Grid cols={3}>
						<Button onClick={() => dispatchTask(currentTask.description, [1])}>Assign to Agent A</Button>
						<Button onClick={() => dispatchTask(currentTask.description, [2])}>Assign to Agent B</Button>
						<Button onClick={() => dispatchTask(currentTask.description, [1, 2])}>Assign to Both</Button>
					</Grid>

					{/* Commit/Push UI */}
					<Card>
						<Text size="sm">Commit Message:</Text>
						<Input value={commitMessage} onChange={e => setCommitMessage(e.target.value)} />
						<Button onClick={handleCommit}>Commit</Button>
						<Button onClick={handlePush}>Push</Button>
					</Card>
				</Card>
			)}

			<Button onClick={() => dispatchTask("Simplify for Vercel")}>Start Simplification</Button>
		</div>
	);
};

export default MissionControl;
