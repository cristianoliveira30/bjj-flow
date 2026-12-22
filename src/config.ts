export const repoUrl = 'https://github.com/cristianoliveira30/bjj-flow';

// Donation channels. Leave a field empty until the account exists: the support page only lists filled ones,
// and with none filled every "support" button asks for a GitHub star instead.
export const sponsor = {
  github: '', // GitHub username, once enrolled at github.com/sponsors
  kofi: '', // ko-fi.com/<this>
  pixKey: '', // prefer a random key (chave aleatória): it is shown publicly
  pixName: '', // receiver name the bank app shows, so donors know it is right
};
export const hasDonation = Object.values(sponsor).some(Boolean);
