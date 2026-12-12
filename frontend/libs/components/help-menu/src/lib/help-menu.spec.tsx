import { fireEvent, render, screen, within } from '@testing-library/react';

import HelpMenuButton from './help-menu';

describe('HelpMenuButton', () => {
  
  it('should render successfully', () => {
    const { baseElement } = render(<HelpMenuButton />);
    expect(baseElement).toBeTruthy();
  });
  
  it('opens the bundled contributor profiles from Help', async () => {
    render(<HelpMenuButton />);
    fireEvent.click(screen.getByRole('button', { name: 'Help' }));
    fireEvent.click(await screen.findByText('Contributors'));
    const dialog = await screen.findByRole('dialog', { name: 'Contributors' });
    const profiles = within(dialog).getAllByRole('link');
    for (const profile of profiles) {
      const login = profile.textContent?.trim().slice(1);
      expect(profile.getAttribute('href')).toBe(`https://github.com/${login}`);
    }
  });

  it('opens the update dialog from Help', async () => {
    render(<HelpMenuButton />);
    fireEvent.click(screen.getByRole('button', { name: 'Help' }));
    fireEvent.click(await screen.findByText('Check for Updates…'));
    expect(await screen.findByRole('dialog', { name: 'Check for Updates' }, { timeout: 5000 })).toBeTruthy();
    expect(screen.getByText('The web app updates when you reload. Open Releases to get the desktop app.')).toBeTruthy();
  });
});
