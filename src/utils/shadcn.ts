import { initShadcnUI } from '@shadcn/ui';
import 'antd'; // Auto-import Ant Design CSS
import 'magic-ui'; // Auto-import Magic UI CSS

// Global initialization
export const initShadcn = () => {
	initShadcnUI(); // ShadCN initialization
};

// MCP integration (register custom components if needed)
export const registerMCPComponents = () => {
	// Add MCP-specific component registration here
};

// Optional: Save dark mode state to localStorage
export const saveDarkMode = (isDarkMode: boolean) => {
	localStorage.setItem('darkMode', JSON.stringify(isDarkMode));
};
