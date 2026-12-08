// Asks the API of the end-to-end server, as the administration does, whether the session made
// offline arrived complete. The fixed login code exists only in test mode (NODE_ENV=test).
const api = 'http://localhost:3000/api';
const json = { 'Content-Type': 'application/json' };

http.post(`${api}/auth`, { headers: json, body: JSON.stringify({ email: ADMIN_EMAIL }) });
const login = http.post(`${api}/auth/verify`, {
  headers: json,
  body: JSON.stringify({ email: ADMIN_EMAIL, code: ADMIN_CODE }),
});
const token = login.headers.token || login.headers.Token;
if (!token) throw new Error(`Connexion à l'administration refusée (${login.status})`);
const auth = { Authorization: `Bearer ${token}` };

const sessions = json_parse(http.get(`${api}/session`, { headers: auth }).body);
const session = sessions.find(item => item.teacher && item.teacher.name === 'Ruth');
if (!session) throw new Error('La séance de Ruth KABEYA n’est pas arrivée sur le serveur');

const details = json_parse(http.get(`${api}/session/${session.id}/details`, { headers: auth }).body);
const answers = details.answers.length;
const scores = details.scores.filter(score => score.value).length;
const signed = details.signatures.filter(item => item.svg).length;
const dashboard = json_parse(http.get(`${api}/dashboard/rdc`, { headers: auth }).body);

output.verification = {
  statut: session.session_status,
  reponses: answers,
  cotes: scores,
  objectifs: details.pdp ? details.pdp.objectives.length : 0,
  pdp: details.pdp ? details.pdp.status : null,
  notes: details.notes.length,
  signatures: signed,
  seancesTableauDeBord: dashboard.totals.closed_sessions,
};

function json_parse(text) {
  return JSON.parse(text);
}
