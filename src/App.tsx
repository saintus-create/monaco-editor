import React, { useEffect } from 'react';
import MissionControl from './components/MissionControl';
import { initShadcn } from './utils/shadcn';

function App() {
	useEffect(() => {
		initShadcn(); // Global UI initialization
	}, []);

	return <MissionControl />;
}

export default App;
