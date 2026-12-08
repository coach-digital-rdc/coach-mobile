// Asks the API of the end-to-end server whether the learning circle arrived with its participants
const api = 'http://localhost:3000/api';
const json = { 'Content-Type': 'application/json' };

http.post(`${api}/auth`, { headers: json, body: JSON.stringify({ email: ADMIN_EMAIL }) });
const login = http.post(`${api}/auth/verify`, {
  headers: json,
  body: JSON.stringify({ email: ADMIN_EMAIL, code: ADMIN_CODE }),
});
const token = login.headers.token || login.headers.Token;
if (!token) throw new Error(`Connexion à l'administration refusée (${login.status})`);

const circles = JSON.parse(
  http.get(`${api}/tlc-evaluations`, { headers: { Authorization: `Bearer ${token}` } }).body,
);
const circle = circles.find(item => (item.participants || '').indexOf('Grace MBUYI') >= 0);
if (!circle) throw new Error("Le cercle d'apprentissage n'est pas arrivé sur le serveur");

output.cercle = { participants: circle.participants_count, evaluation: circle.evaluation };
