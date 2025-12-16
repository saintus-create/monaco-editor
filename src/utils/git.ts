import { exec } from 'child_process';
import { join } from 'path';

const repoRoot = join(__dirname, '..', '..'); // Adjust path as needed

export const commitChanges = (message: string) => {
	return new Promise((resolve, reject) => {
		exec(`git add . && git commit -m "${message}"`, { cwd: repoRoot }, (error, stdout, stderr) => {
			if (error) {
				reject(new Error(`Commit failed: ${stderr}`));
			} else {
				resolve(stdout);
			}
		});
	});
};

export const pushChanges = () => {
	return new Promise((resolve, reject) => {
		exec(`git push origin main`, { cwd: repoRoot }, (error, stdout, stderr) => {
			if (error) {
				reject(new Error(`Push failed: ${stderr}`));
			} else {
				resolve(stdout);
			}
		});
	});
};
