const mongoose = require("mongoose");

const userSessionSchema = new mongoose.Schema(
  {
    id: { type: Number },
    userid: { type: Number, required: true },
    token: { type: String, required: true },

    acknowledged: { type: Number, default: 0 },
    actionpriority: { type: Number, default: 0 },

    sessionstart: { type: String },
    sessionend: { type: String },

    sessionrecorded: { type: Number, default: 0 },
    sessionrecordurl: { type: String },

    sessiondescription: { type: String },

    sessionusername: { type: String },
    sessionemail: { type: String },
    sessionfirstname: { type: String },
    sessionlastname: { type: String },
    sessionfullname: { type: String },

    sessioncomplete: { type: Number, default: 0 },

    twofactorkey: { type: String },
    twofactorkeysmsdestination: { type: String },
    twofactorkeyemaildestination: { type: String },
    twofactorprovider: { type: String },
    twofactorprovidertoken: { type: String },
    twofactorproviderauthstring: { type: String },
     // NEW
    ipaddress: { type: String },
    location: { type: String },
    useridasstring: { type: String },

    // Added for the Z2UsersessionController.cs port (sign-in/sign-out, apisec-check) - see
    // routes/UserSessionSecureRoutes.js. googleToken/facebookToken/microsoftToken/targetcipher match the C#
    // Usersession model's fields of the same name; role/role2/role3/customerId are snapshotted from the owning
    // User at sign-in time, same as the C# SignIn() handler.
    googleToken: { type: String },
    facebookToken: { type: String },
    microsoftToken: { type: String },
    targetcipher: { type: String },
    captcha: { type: String },
    role: { type: String },
    role2: { type: String },
    role3: { type: String },
    customerId: { type: String }
  },
  { timestamps: true }
);

module.exports = mongoose.model("UserSession", userSessionSchema);
