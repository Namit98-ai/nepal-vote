require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const path = require('path');
const connectDB = require('./lib/db');
const { User, Election, Vote } = require('./lib/models');

const app = express();
const PORT = process.env.PORT || 8000;
const JWT_SECRET = process.env.JWT_SECRET || 'nepal_vote_secret_2024';

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const PROVINCES = ['Koshi','Madhesh','Bagmati','Gandaki','Lumbini','Karnali','Sudurpashchim'];
const DISTRICTS = ['Kathmandu','Lalitpur','Bhaktapur','Pokhara','Chitwan','Butwal','Birgunj','Biratnagar','Dharan','Nepalgunj','Dhangadhi','Janakpur','Hetauda','Itahari','Damak','Bharatpur'];
const PARTIES = ['Nepali Congress','CPN-UML','CPN (Maoist Centre)','Rastriya Swatantra Party','Rastriya Prajatantra Party','Janajati Party Nepal','CPN (Unified Socialist)','People\'s Socialist Party'];
const PARTY_COLORS = {'Nepali Congress':'#1565c0','CPN-UML':'#c62828','CPN (Maoist Centre)':'#b71c1c','Rastriya Swatantra Party':'#1b5e20','Rastriya Prajatantra Party':'#f57f17','Janajati Party Nepal':'#4a148c','CPN (Unified Socialist)':'#880e4f','People\'s Socialist Party':'#e65100'};

async function seedData() {
  await connectDB();
  if (await User.findOne({ role: 'admin' })) return;

  const admin = await User.create({ name: 'Election Admin', email: 'admin@vote.gov.np', password: bcrypt.hashSync('admin123', 10), role: 'admin', district: 'Kathmandu', province: 'Bagmati', isVerified: true });
  await User.create({ name: 'Ram Bahadur Thapa', email: 'ram@voter.np', password: bcrypt.hashSync('voter123', 10), role: 'voter', phone: '9841000001', district: 'Kathmandu', province: 'Bagmati', citizenshipNo: 'KTM-001-2024', isVerified: true });
  await User.create({ name: 'Sita Devi Sharma', email: 'sita@voter.np', password: bcrypt.hashSync('voter123', 10), role: 'voter', phone: '9841000002', district: 'Pokhara', province: 'Gandaki', citizenshipNo: 'PKR-002-2024', isVerified: true });

  const now = new Date();
  await Election.create([
    {
      title: 'Kathmandu Metropolitan City Mayor Election 2081',
      description: 'Local election for the Mayor of Kathmandu Metropolitan City. Citizens of Kathmandu district are eligible to vote.',
      type: 'local', province: 'Bagmati', district: 'Kathmandu',
      startDate: new Date(now.getTime() - 2*86400000),
      endDate: new Date(now.getTime() + 5*86400000),
      status: 'active', isPublic: true, totalVotes: 1247, createdBy: admin._id,
      candidates: [
        { name: 'Bidya Sundar Shakya', party: 'Nepali Congress', partyColor: '#1565c0', photo: 'https://ui-avatars.com/api/?name=Bidya+Sundar+Shakya&background=1565c0&color=fff&size=128', bio: 'Experienced politician with 20 years of public service. Former Deputy Mayor.', district: 'Kathmandu', voteCount: 487 },
        { name: 'Keshav Sthapit', party: 'CPN-UML', partyColor: '#c62828', photo: 'https://ui-avatars.com/api/?name=Keshav+Sthapit&background=c62828&color=fff&size=128', bio: 'Civil engineer and urban planning expert. Advocates for sustainable city development.', district: 'Kathmandu', voteCount: 412 },
        { name: 'Sirjana Singh', party: 'CPN (Maoist Centre)', partyColor: '#b71c1c', photo: 'https://ui-avatars.com/api/?name=Sirjana+Singh&background=b71c1c&color=fff&size=128', bio: 'Social activist and women rights advocate. 15 years in community development.', district: 'Kathmandu', voteCount: 348 },
      ]
    },
    {
      title: 'Bagmati Province Chief Minister Confidence Vote',
      description: 'Vote of confidence for the proposed Chief Minister of Bagmati Province Assembly.',
      type: 'provincial', province: 'Bagmati',
      startDate: new Date(now.getTime() + 3*86400000),
      endDate: new Date(now.getTime() + 10*86400000),
      status: 'upcoming', isPublic: true, totalVotes: 0, createdBy: admin._id,
      candidates: [
        { name: 'Shakti Basnet', party: 'Nepali Congress', partyColor: '#1565c0', photo: 'https://ui-avatars.com/api/?name=Shakti+Basnet&background=1565c0&color=fff&size=128', bio: 'Senior leader with extensive administrative experience.', province: 'Bagmati', voteCount: 0 },
        { name: 'Rajendra Pandey', party: 'CPN-UML', partyColor: '#c62828', photo: 'https://ui-avatars.com/api/?name=Rajendra+Pandey&background=c62828&color=fff&size=128', bio: 'Development focused leader advocating for infrastructure growth.', province: 'Bagmati', voteCount: 0 },
      ]
    },
    {
      title: 'Nepal Student Union President Election 2081',
      description: 'Annual election for the President of Nepal Student Union. Open to all registered university students.',
      type: 'other',
      startDate: new Date(now.getTime() - 5*86400000),
      endDate: new Date(now.getTime() - 1*86400000),
      status: 'ended', isPublic: true, totalVotes: 8934, createdBy: admin._id,
      candidates: [
        { name: 'Suman Timsina', party: 'ANNFSU', partyColor: '#1565c0', photo: 'https://ui-avatars.com/api/?name=Suman+Timsina&background=1565c0&color=fff&size=128', bio: 'Third year student of Tribhuvan University. Active in student rights movement.', voteCount: 3845 },
        { name: 'Anita Gurung', party: 'ANNISU-R', partyColor: '#c62828', photo: 'https://ui-avatars.com/api/?name=Anita+Gurung&background=c62828&color=fff&size=128', bio: 'Student leader focused on scholarship reforms and campus facilities.', voteCount: 3102 },
        { name: 'Binod Maharjan', party: 'Independent', partyColor: '#374151', photo: 'https://ui-avatars.com/api/?name=Binod+Maharjan&background=374151&color=fff&size=128', bio: 'Independent candidate running on academic excellence platform.', voteCount: 1987 },
      ]
    },
    {
      title: 'Pokhara Metropolitan City Deputy Mayor Election',
      description: 'Election for Deputy Mayor of Pokhara Metropolitan City. All citizens of Pokhara district are eligible.',
      type: 'local', province: 'Gandaki', district: 'Pokhara',
      startDate: new Date(now.getTime() + 7*86400000),
      endDate: new Date(now.getTime() + 14*86400000),
      status: 'upcoming', isPublic: true, totalVotes: 0, createdBy: admin._id,
      candidates: [
        { name: 'Manju Devi Adhikari', party: 'Rastriya Swatantra Party', partyColor: '#1b5e20', photo: 'https://ui-avatars.com/api/?name=Manju+Devi+Adhikari&background=1b5e20&color=fff&size=128', bio: 'Tourism industry expert. Wants to develop Pokhara as world-class tourist destination.', district: 'Pokhara', voteCount: 0 },
        { name: 'Harka Bahadur Gurung', party: 'CPN-UML', partyColor: '#c62828', photo: 'https://ui-avatars.com/api/?name=Harka+Bahadur+Gurung&background=c62828&color=fff&size=128', bio: 'Former ward chair with proven track record in local governance.', district: 'Pokhara', voteCount: 0 },
        { name: 'Puja Sharma', party: 'Nepali Congress', partyColor: '#1565c0', photo: 'https://ui-avatars.com/api/?name=Puja+Sharma&background=1565c0&color=fff&size=128', bio: 'Educator and community worker dedicated to women empowerment.', district: 'Pokhara', voteCount: 0 },
      ]
    },
  ]);
  console.log('✅ Nepal Vote seeded');
}
seedData().catch(console.error);

// ── Helpers ───────────────────────────────────────────────────────────────────
function auth(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Unauthorized' });
  try { req.user = jwt.verify(token, JWT_SECRET); next(); }
  catch { res.status(401).json({ error: 'Invalid token' }); }
}
function adminAuth(req, res, next) {
  auth(req, res, () => req.user.role === 'admin' ? next() : res.status(403).json({ error: 'Admin only' }));
}

// ── AUTH ──────────────────────────────────────────────────────────────────────
app.post('/api/auth/register', async (req, res) => {
  try {
    await connectDB();
    const { name, email, password, phone, district, province, citizenshipNo, dob } = req.body;
    if (!name || !email || !password) return res.status(400).json({ error: 'Name, email and password required' });
    if (await User.findOne({ email })) return res.status(409).json({ error: 'Email already registered' });
    if (citizenshipNo && await User.findOne({ citizenshipNo })) return res.status(409).json({ error: 'Citizenship number already registered' });
    const user = await User.create({ name, email, password: bcrypt.hashSync(password, 10), phone, district, province, citizenshipNo, dob, isVerified: true });
    const token = jwt.sign({ id: user._id, name: user.name, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role, district: user.district, province: user.province, isVerified: user.isVerified } });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    await connectDB();
    const user = await User.findOne({ email: req.body.email });
    if (!user || !bcrypt.compareSync(req.body.password, user.password)) return res.status(401).json({ error: 'Invalid credentials' });
    const token = jwt.sign({ id: user._id, name: user.name, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role, district: user.district, province: user.province, isVerified: user.isVerified, hasVoted: user.hasVoted } });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.get('/api/auth/me', auth, async (req, res) => {
  try {
    await connectDB();
    const user = await User.findById(req.user.id).select('-password');
    res.json(user);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// ── PUBLIC ELECTIONS ──────────────────────────────────────────────────────────
app.get('/api/elections', async (req, res) => {
  try {
    await connectDB();
    const { status, type, province } = req.query;
    const q = { isPublic: true };
    if (status) q.status = status;
    if (type) q.type = type;
    if (province) q.province = province;
    const elections = await Election.find(q).sort({ createdAt: -1 });
    res.json(elections);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.get('/api/elections/:id', async (req, res) => {
  try {
    await connectDB();
    const election = await Election.findById(req.params.id);
    if (!election) return res.status(404).json({ error: 'Election not found' });
    res.json(election);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.get('/api/stats', async (req, res) => {
  try {
    await connectDB();
    const [totalElections, activeElections, totalVoters, totalVotes] = await Promise.all([
      Election.countDocuments(), Election.countDocuments({ status: 'active' }),
      User.countDocuments({ role: 'voter' }), Vote.countDocuments()
    ]);
    res.json({ totalElections, activeElections, totalVoters, totalVotes, provinces: PROVINCES, districts: DISTRICTS, parties: PARTIES });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// ── VOTING ────────────────────────────────────────────────────────────────────
app.post('/api/elections/:id/vote', auth, async (req, res) => {
  try {
    await connectDB();
    const { candidateId } = req.body;
    if (!candidateId) return res.status(400).json({ error: 'Please select a candidate' });

    const election = await Election.findById(req.params.id);
    if (!election) return res.status(404).json({ error: 'Election not found' });
    if (election.status !== 'active') return res.status(400).json({ error: 'This election is not currently active' });

    const voter = await User.findById(req.user.id);
    if (!voter.isVerified) return res.status(403).json({ error: 'Your account is not verified' });
    if (voter.hasVoted.map(id => id.toString()).includes(election._id.toString())) {
      return res.status(409).json({ error: 'You have already voted in this election' });
    }

    const candidate = election.candidates.id(candidateId);
    if (!candidate) return res.status(404).json({ error: 'Candidate not found' });

    // Record vote
    await Vote.create({ election: election._id, voter: req.user.id, candidateId, candidateName: candidate.name, party: candidate.party, ipAddress: req.ip });

    // Update counts
    candidate.voteCount++;
    election.totalVotes++;
    await election.save();

    voter.hasVoted.push(election._id);
    await voter.save();

    res.json({ message: `Vote cast successfully for ${candidate.name} (${candidate.party})`, candidate: candidate.name, party: candidate.party });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.get('/api/elections/:id/results', async (req, res) => {
  try {
    await connectDB();
    const election = await Election.findById(req.params.id);
    if (!election) return res.status(404).json({ error: 'Not found' });
    const sorted = [...election.candidates].sort((a, b) => b.voteCount - a.voteCount);
    const winner = election.status === 'ended' ? sorted[0] : null;
    res.json({ election, results: sorted, winner, totalVotes: election.totalVotes });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.get('/api/my-votes', auth, async (req, res) => {
  try {
    await connectDB();
    const votes = await Vote.find({ voter: req.user.id }).populate('election', 'title type status startDate endDate').sort({ createdAt: -1 });
    res.json(votes);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.get('/api/check-voted/:electionId', auth, async (req, res) => {
  try {
    await connectDB();
    const vote = await Vote.findOne({ election: req.params.electionId, voter: req.user.id });
    res.json({ hasVoted: !!vote, vote: vote || null });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// ── ADMIN ─────────────────────────────────────────────────────────────────────
app.get('/api/admin/stats', adminAuth, async (req, res) => {
  try {
    await connectDB();
    const [totalElections, activeElections, upcomingElections, endedElections, totalVoters, totalVotes, recentElections] = await Promise.all([
      Election.countDocuments(), Election.countDocuments({ status: 'active' }),
      Election.countDocuments({ status: 'upcoming' }), Election.countDocuments({ status: 'ended' }),
      User.countDocuments({ role: 'voter' }), Vote.countDocuments(),
      Election.find().sort({ createdAt: -1 }).limit(5)
    ]);
    res.json({ totalElections, activeElections, upcomingElections, endedElections, totalVoters, totalVotes, recentElections });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.get('/api/admin/elections', adminAuth, async (req, res) => {
  try { await connectDB(); res.json(await Election.find().sort({ createdAt: -1 })); }
  catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/api/admin/elections', adminAuth, async (req, res) => {
  try {
    await connectDB();
    const { title, description, type, province, district, candidates, startDate, endDate, isPublic } = req.body;
    if (!title || !startDate || !endDate) return res.status(400).json({ error: 'Title, start and end date required' });
    const now = new Date();
    const start = new Date(startDate);
    const status = start > now ? 'upcoming' : new Date(endDate) < now ? 'ended' : 'active';
    const election = await Election.create({ title, description, type, province, district, candidates: candidates || [], startDate, endDate, status, isPublic: isPublic !== false, createdBy: req.user.id });
    res.json(election);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.put('/api/admin/elections/:id', adminAuth, async (req, res) => {
  try {
    await connectDB();
    const election = await Election.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(election);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.delete('/api/admin/elections/:id', adminAuth, async (req, res) => {
  try {
    await connectDB();
    await Election.findByIdAndDelete(req.params.id);
    await Vote.deleteMany({ election: req.params.id });
    res.json({ message: 'Election deleted' });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.put('/api/admin/elections/:id/status', adminAuth, async (req, res) => {
  try {
    await connectDB();
    const election = await Election.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
    res.json(election);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.get('/api/admin/voters', adminAuth, async (req, res) => {
  try { await connectDB(); res.json(await User.find({ role: 'voter' }).select('-password').sort({ createdAt: -1 })); }
  catch (e) { res.status(500).json({ error: e.message }); }
});

app.put('/api/admin/voters/:id/verify', adminAuth, async (req, res) => {
  try {
    await connectDB();
    const user = await User.findByIdAndUpdate(req.params.id, { isVerified: req.body.isVerified }, { new: true }).select('-password');
    res.json(user);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.delete('/api/admin/voters/:id', adminAuth, async (req, res) => {
  try { await connectDB(); await User.findByIdAndDelete(req.params.id); res.json({ message: 'Deleted' }); }
  catch (e) { res.status(500).json({ error: e.message }); }
});

app.get('/api/admin/votes', adminAuth, async (req, res) => {
  try { await connectDB(); res.json(await Vote.find().sort({ createdAt: -1 }).limit(200)); }
  catch (e) { res.status(500).json({ error: e.message }); }
});

app.get('/admin*', (req, res) => res.sendFile(path.join(__dirname, 'public/admin/index.html')));
app.get('*', (req, res) => res.sendFile(path.join(__dirname, 'public/index.html')));

app.listen(PORT, () => console.log(`\n🗳️  Nepal Vote running at http://localhost:${PORT}\n   Admin: http://localhost:${PORT}/admin  (admin@vote.gov.np / admin123)\n   Demo Voter: ram@voter.np / voter123\n`));
module.exports = app;
