const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['voter', 'admin'], default: 'voter' },
  phone: String,
  district: String,
  province: String,
  citizenshipNo: { type: String, unique: true, sparse: true },
  dob: Date,
  isVerified: { type: Boolean, default: false },
  hasVoted: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Election' }],
}, { timestamps: true });

const candidateSchema = new mongoose.Schema({
  name: { type: String, required: true },
  party: { type: String, required: true },
  partySymbol: String,
  partyColor: { type: String, default: '#4f46e5' },
  photo: String,
  bio: String,
  district: String,
  province: String,
  voteCount: { type: Number, default: 0 },
});

const electionSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  type: { type: String, enum: ['national', 'provincial', 'local', 'party', 'other'], default: 'other' },
  province: String,
  district: String,
  candidates: [candidateSchema],
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  status: { type: String, enum: ['upcoming', 'active', 'ended'], default: 'upcoming' },
  totalVotes: { type: Number, default: 0 },
  voterTurnout: { type: Number, default: 0 },
  isPublic: { type: Boolean, default: true },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true });

const voteSchema = new mongoose.Schema({
  election: { type: mongoose.Schema.Types.ObjectId, ref: 'Election', required: true },
  voter: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  candidateId: { type: mongoose.Schema.Types.ObjectId, required: true },
  candidateName: String,
  party: String,
  ipAddress: String,
}, { timestamps: true });

module.exports = {
  User: mongoose.models.User || mongoose.model('User', userSchema),
  Election: mongoose.models.Election || mongoose.model('Election', electionSchema),
  Vote: mongoose.models.Vote || mongoose.model('Vote', voteSchema),
};
