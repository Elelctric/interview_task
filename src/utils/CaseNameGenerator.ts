export function generateCaseName(): string {
  let uid = '';
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
  const charactersLength = characters.length;
  let counter = 0;
  while (counter < 5) {
    uid += characters.charAt(Math.floor(Math.random() * charactersLength));
    counter += 1;
  }

  return `case__${uid}`;
}