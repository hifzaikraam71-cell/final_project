import Committee from '../models/Committee.js';

const formatCommittee = (doc) => ({
  id: doc._id.toString(),
  _id: doc._id.toString(),
  name: doc.name,
  description: doc.description,
  creator: doc.creator,
  members: doc.members,
  maxMembers: doc.maxMembers,
  monthlyAmount: doc.monthlyAmount,
  durationMonths: doc.durationMonths,
  progress: doc.progress,
  status: doc.status,
  createdAt: doc.createdAt,
});

export const createCommittee = async (req, res) => {
  try {
    const { name, description, creator, maxMembers, monthlyAmount, durationMonths, status } =
      req.body;

    if (!name?.trim()) {
      return res.status(400).json({ message: 'Committee name is required' });
    }
    if (!monthlyAmount || Number(monthlyAmount) < 1) {
      return res.status(400).json({ message: 'Valid monthly amount is required' });
    }

    const committee = await Committee.create({
      name: name.trim(),
      description: description?.trim() || '',
      creator: creator?.trim() || req.admin?.name || 'Hifza',
      createdBy: req.admin?._id,
      maxMembers: Number(maxMembers) || 20,
      monthlyAmount: Number(monthlyAmount),
      durationMonths: Number(durationMonths) || 12,
      status: status || 'active',
      members: 0,
      progress: 0,
    });

    res.status(201).json({
      message: 'Committee created successfully',
      committee: formatCommittee(committee),
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const message = Object.values(error.errors)
        .map((e) => e.message)
        .join(', ');
      return res.status(400).json({ message });
    }
    res.status(500).json({ message: error.message || 'Failed to create committee' });
  }
};

export const getCommittees = async (req, res) => {
  try {
    const { search, status } = req.query;
    const filter = {};

    if (status && status !== 'all') {
      filter.status = status;
    }
    if (search?.trim()) {
      const q = search.trim();
      filter.$or = [
        { name: { $regex: q, $options: 'i' } },
        { creator: { $regex: q, $options: 'i' } },
      ];
    }

    const committees = await Committee.find(filter).sort({ createdAt: -1 });
    res.json(committees.map(formatCommittee));
  } catch (error) {
    res.status(500).json({ message: error.message || 'Failed to fetch committees' });
  }
};

export const getCommitteeById = async (req, res) => {
  try {
    const committee = await Committee.findById(req.params.id);
    if (!committee) {
      return res.status(404).json({ message: 'Committee not found' });
    }
    res.json(formatCommittee(committee));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
