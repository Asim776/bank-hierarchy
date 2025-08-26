import React, { useState, useEffect } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

function AccountForm() {
  const [formData, setFormData] = useState({
    CustomerName: "",
    AreaEntityId: "",
    BranchEntityId: "",
    AccountTitle: ""
  });

  const [areas, setAreas] = useState([]);
  const [branches, setBranches] = useState([]);

  // ✅ Fetch Areas and Branches from backend
  useEffect(() => {
    axios
      .get("http://localhost:5000/api/areas")
      .then((res) => setAreas(res.data))
      .catch((err) => console.error(err));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    if (name === "AreaEntityId") {
      const selectedArea = areas.find(
        (area) => area.areaEntityId === parseInt(value, 10)
      );
      setBranches(selectedArea ? selectedArea.branches : []);
      setFormData((prev) => ({ ...prev, BranchEntityId: "" })); // Reset branch when area changes
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/accounts", formData);
      alert("✅ Account Created Successfully!");
      setFormData({
        CustomerName: "",
        AreaEntityId: "",
        BranchEntityId: "",
        AccountTitle: ""
      });
      setBranches([]);
    } catch (err) {
      console.error(err);
      alert("❌ Failed to create account");
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="card shadow-lg p-4" style={{ width: "400px" }}>
        <h2 className="text-center mb-4">Create Account</h2>
        <form onSubmit={handleSubmit}>
          {/* ✅ Customer Name */}
          <div className="mb-3">
            <input
              type="text"
              name="CustomerName"
              placeholder="Customer Name"
              value={formData.CustomerName}
              onChange={handleChange}
              className="form-control"
            />
          </div>

          {/* ✅ Area Dropdown */}
          <div className="mb-3">
            <select
              name="AreaEntityId"
              value={formData.AreaEntityId}
              onChange={handleChange}
              className="form-select"
            >
              <option value="">Select Area</option>
              {areas.map((area, index) => (
                <option key={index} value={area.areaEntityId}>
                  {area.areaName}
                </option>
              ))}
            </select>
          </div>

          {/* ✅ Branch Dropdown */}
          <div className="mb-3">
            <select
              name="BranchEntityId"
              value={formData.BranchEntityId}
              onChange={handleChange}
              className="form-select"
              disabled={!branches.length}
            >
              <option value="">Select Branch</option>
              {branches.map((branch, index) => (
                <option key={index} value={branch.branchEntityId}>
                  {branch.branchName}
                </option>
              ))}
            </select>
          </div>

          {/* ✅ Account Title */}
          <div className="mb-3">
            <input
              type="text"
              name="AccountTitle"
              placeholder="Account Title"
              value={formData.AccountTitle}
              onChange={handleChange}
              className="form-control"
            />
          </div>

          <button type="submit" className="btn btn-primary w-100">
            Create Account
          </button>
        </form>
      </div>
    </div>
  );
}

export default AccountForm;
