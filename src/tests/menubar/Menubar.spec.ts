import { render } from '@testing-library/svelte';
import { userEvent } from '@testing-library/user-event';
import { describe, test, expect } from 'vitest';
import MenubarTest from './MenubarTest.svelte';

describe('Menubar pointer interaction', () => {
	test('switches between menus with touch', async () => {
		const user = userEvent.setup();
		const { getByTestId } = render(MenubarTest);
		const file = getByTestId('file');
		const edit = getByTestId('edit');
		await user.pointer({ keys: '[TouchA]', target: file });
		expect(file).toHaveAttribute('aria-expanded', 'true');
		expect(edit).toHaveAttribute('aria-expanded', 'false');
		await user.pointer({ keys: '[TouchA]', target: edit });
		expect(file).toHaveAttribute('aria-expanded', 'false');
		expect(edit).toHaveAttribute('aria-expanded', 'true');
		await user.pointer({ keys: '[TouchA]', target: edit });
		expect(edit).toHaveAttribute('aria-expanded', 'false');
	});
	test('retains hover navigation for a mouse', async () => {
		const user = userEvent.setup();
		const { getByTestId } = render(MenubarTest);
		const file = getByTestId('file');
		const edit = getByTestId('edit');
		await user.hover(file);
		expect(file).toHaveAttribute('aria-expanded', 'false');
		await user.click(file);
		await user.hover(edit);
		expect(file).toHaveAttribute('aria-expanded', 'false');
		expect(edit).toHaveAttribute('aria-expanded', 'true');
	});
});
