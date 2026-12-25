export const repoUrl = 'https://github.com/cristianoliveira30/bjj-flow';

// Donation channels. Leave a field empty until the account exists: the support page only lists filled ones,
// and with none filled every "support" button asks for a GitHub star instead.
export const sponsor = {
  github: 'cristianoliveira30', // GitHub username, once enrolled at github.com/sponsors
  kofi: 'cristianoliveira30', // ko-fi.com/<this>
  pixKey: '+5591981270277', // shown publicly; the owner chose this key
  pixName: 'Cristian Oliveira', // the bank app shows the full legal name on payment
};
export const hasDonation = Boolean(sponsor.github || sponsor.kofi || sponsor.pixKey);

// The sister site, linked above the footer of every page. Both sites use /pt/ and /en/.
export const sister = { url: 'https://thekarateflow.com', name: 'The Karate Flow' };
