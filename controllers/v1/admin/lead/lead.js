import MESSAGES from "../../../../model/helpers/messagehelper.js";
import Lead from "../../../../model/leadModel.js";

export const createLead = async (req, res) => {
  try {
    // Create new lead
    const newLead = new Lead({
      name: req.body.name,
      phone: req.body.phone,
      altphone: req.body.altphone,
      email: req.body.email,
      altemail: req.body.altemail,
      status: req.body.status || "New",
      qualification: req.body.qualification || "High School",
      interestfield: req.body.interestfield || "Web Development",
      source: req.body.source || "Website",
      assignedto: req.body.assignedto || "Om Kapoor",
      jobinterest: req.body.jobinterest || "Select Job Interest",
      state: req.body.state,
      city: req.body.city,
      passoutyear: req.body.passoutyear || new Date().getFullYear(),
      heardfrom: req.body.heardfrom || "Google",
    });

    await newLead.save();

    return res.status(MESSAGES.rescode.HTTP_CREATE).json({
      message: MESSAGES.apiSuccessStrings.ADDED("Lead"),
      data: {
        lead: newLead,
      },
    });
  } catch (error) {
    return res
      .status(MESSAGES.rescode.HTTP_INTERNAL_SERVER_ERROR)
      .json({ message: MESSAGES.apiErrorStrings.SERVER_ERROR, error });
  }
};

export const getAllLeads = async (req, res) => {
try {
    const searchKey = ["name", "email", "phone", "city", "state"];

  let project = {
    _id: 1,
    name: 1,
    phone: 1,
    email: 1,
    status: 1,
    qualification: 1,
    interestfield: 1,
    source: 1,
    assignedto: 1,
    jobinterest: 1,
    city: 1,
    state: 1,
    passoutyear: 1,
    heardfrom: 1,
    createdAt: 1,
  };

  // Build pipeline
  let pipeline = [];
  const filters = {};
  if (req.query.status) filters.status = req.query.status;
  if (req.query.city) filters.city = req.query.city;
  if (req.query.state) filters.state = req.query.state;
  if (req.query.assignedto) filters.assignedto = req.query.assignedto;
  // Filter by status
  if (req.query.status) {
    pipeline.push({
      $match: { status: req.query.status },
    });
  }

  const rows = await Lead.paginate({
    pipeline,
    searchKey,
    project,
    queryParams: req.query,
  });

   return res.status(MESSAGES.rescode.HTTP_OK).json({ data: rows });
} catch (error) {
   return res
      .status(MESSAGES.rescode.HTTP_INTERNAL_SERVER_ERROR)
      .json({ message: MESSAGES.apiErrorStrings.SERVER_ERROR, error });
}
};
