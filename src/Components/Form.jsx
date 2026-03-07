import React, { useState } from "react";
import "./style.css";
import { useNavigate } from "react-router-dom";

function Form() {
  const [formData, setFormData] = useState({
    Name: "",
    Address: "",
    City: "",
    CensusCode: "",
    FeederCode: "",

    SubDivisionName: "",
    MobileNo: "",
    RouteCode: "",
    BillMonth: "",
    BillDate: "",
    DueDate: "",
    FromDate: "",
    ToDate: "",

    ConsumerNo: "",
    MeterNo: "",
    SecurityDeposite: "",
    Phase: "",
    MF: "",
    MAXDemand: "",
    MeterRentCode: "",
    HPKW: "",

    CurrentReadingUnit: "",
    PastReadingUnit: "",
    ConsumptionUnit: "",

    CurrentReadingReactiveUnit: "",
    PastReadingReactiveUnit: "",
    ConsumptionReactiveUnit: "",

    PeakBiDirectionalMeterUnit: "",

    OffPeakCurrentReadingUnit: "",
    OffPeakPastReadingUnit: "",
    OffPeakConsumptionUnit: "",

    NightUnitCurrentReadingUnit: "",
    NightUnitPastReadingUnit: "",

    SolarGenUnitsPastReading: "",

    TotalConsumption: "",
    Average: "",
    AdvanceInterest: "",
    TotalComapanyCharge: "",
    AaverageMaxDemand: "",

    FixedCharge: "",
    EnergyCharge: "",
    FuelCharge:"",
    ElectrictyDuty:"",
    TMT:"",
    TotalBill:"",
   
    UnitMay: "",
    UnitJuly:"",
    UnitSep:"",
    AMay:"",
    AJuly:"",
    ASep:""
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/Bill", { state : formData  });
  };

  return (
    <>
      {/* Header */}
      <header className="app-header">
        <div className="header-content">
          <div>
            <h1 className="header-title">
              <span className="header-icon">⚡</span>
              Electricity Bill Generator
            </h1>
            <p className="header-subtitle">Professional Billing Management System</p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container">
        <div className="container2">
          {/* Form Header */}
          <div className="form-header">
            <h2 className="form-title">DGVCL Bill Application Form</h2>
            <p className="form-description">Enter customer details and billing information to generate electricity bill</p>
          </div>

          <form onSubmit={handleSubmit}>

        <h3>Customer Details</h3>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="Name">Customer Name:</label>
            <input type="text" id="Name" name="Name" placeholder="Enter your name" 
            value={formData.Name} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label htmlFor="Address">Customer Address:</label>
            <input type="text" id="Address" name="Address" placeholder="Enter your address" 
            value={formData.Address} onChange={handleChange} />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="City">City:</label>
            <input type="text" id="City" name="City" placeholder="Enter city" 
            value={formData.City} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label htmlFor="CensusCode">Census Code:</label>
            <input type="number" id="CensusCode" name="CensusCode" placeholder="Census Code" 
            value={formData.CensusCode} onChange={handleChange} />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="FeederCode">Feeder Code:</label>
            <input type="number" id="FeederCode" name="FeederCode" placeholder="Feeder Code" 
            value={formData.FeederCode} onChange={handleChange} />
          </div>
        </div>

        <h3>Bill Information</h3>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="SubDivisionName">Sub Division Name:</label>
            <input type="text" id="SubDivisionName" name="SubDivisionName" placeholder="Sub Division" 
            value={formData.SubDivisionName} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label htmlFor="MobileNo">Mobile No:</label>
            <input type="number" id="MobileNo" name="MobileNo" placeholder="Mobile No" 
            value={formData.MobileNo} onChange={handleChange} pattern="[0-9]{10}" 
            title="Phone number must be 10 digits" required />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="RouteCode">Route Code:</label>
            <input type="number" id="RouteCode" name="RouteCode" placeholder="Route Code" 
            value={formData.RouteCode} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label htmlFor="BillMonth">Bill Month:</label>
            <input type="month" id="BillMonth" name="BillMonth" 
            value={formData.BillMonth} onChange={handleChange} />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="BillDate">Bill Date:</label>
            <input type="date" id="BillDate" name="BillDate" 
            value={formData.BillDate} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label htmlFor="DueDate">Due Date:</label>
            <input type="date" id="DueDate" name="DueDate" 
            value={formData.DueDate} onChange={handleChange} />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="FromDate">From Date:</label>
            <input type="date" id="FromDate" name="FromDate" 
            value={formData.FromDate} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label htmlFor="ToDate">To Date:</label>
            <input type="date" id="ToDate" name="ToDate" 
            value={formData.ToDate} onChange={handleChange} />
          </div>
        </div>

        <h3>Meter Details</h3>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="ConsumerNo">Consumer No:</label>
            <input type="text" id="ConsumerNo" name="ConsumerNo" placeholder="Consumer No" 
            value={formData.ConsumerNo} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label htmlFor="MeterNo">Meter No:</label>
            <input type="number" id="MeterNo" name="MeterNo" placeholder="Meter No" 
            value={formData.MeterNo} onChange={handleChange} />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="SecurityDeposite">Security Deposit:</label>
            <input type="number" id="SecurityDeposite" name="SecurityDeposite" placeholder="Security Deposit" 
            value={formData.SecurityDeposite} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label htmlFor="Phase">Phase:</label>
            <input type="text" id="Phase" name="Phase" placeholder="Phase" value={formData.Phase} onChange={handleChange} />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="MF">MF:</label>
            <input type="number" id="MF" name="MF" placeholder="MF" value={formData.MF} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label htmlFor="MAXDemand">Max Demand:</label>
            <input type="number" id="MAXDemand" name="MAXDemand" placeholder="Max Demand" value={formData.MAXDemand} onChange={handleChange} />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="MeterRentCode">Meter Rent Code:</label>
            <input type="number" id="MeterRentCode" name="MeterRentCode" placeholder="Meter Rent Code" value={formData.MeterRentCode} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label htmlFor="HPKW">HP/KW:</label>
            <input type="number" id="HPKW" name="HPKW" placeholder="HP/KW" value={formData.HPKW} onChange={handleChange} />
          </div>
        </div>

        <h3>Units</h3>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="CurrentReadingUnit">Current Unit:</label>
            <input type="number" id="CurrentReadingUnit" name="CurrentReadingUnit" placeholder="Current Unit" value={formData.CurrentReadingUnit} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label htmlFor="PastReadingUnit">Past Unit:</label>
            <input type="number" id="PastReadingUnit" name="PastReadingUnit" placeholder="Past Unit" value={formData.PastReadingUnit} onChange={handleChange} />
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="ConsumptionUnit">Consumption:</label>
            <input type="number" id="ConsumptionUnit" name="ConsumptionUnit" placeholder="Consumption" value={formData.ConsumptionUnit} onChange={handleChange} />
          </div>
        </div>

        <h3>Charges</h3>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="FixedCharge">Fixed Charge:</label>
            <input type="number" id="FixedCharge" name="FixedCharge" placeholder="Fixed Charge" value={formData.FixedCharge} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label htmlFor="EnergyCharge">Energy Charge:</label>
            <input type="number" id="EnergyCharge" name="EnergyCharge" placeholder="Energy Charge" value={formData.EnergyCharge} onChange={handleChange} />
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="FuelCharge">Fuel Charge:</label>
            <input type="number" id="FuelCharge" name="FuelCharge" placeholder="Fuel Charge" value={formData.FuelCharge} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label htmlFor="ElectrictyDuty">Electricity Duty:</label>
            <input type="number" id="ElectrictyDuty" name="ElectrictyDuty" placeholder="Electricity Duty" value={formData.ElectrictyDuty} onChange={handleChange} />
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="TMT">TMT:</label>
            <input type="number" id="TMT" name="TMT" placeholder="TMT" value={formData.TMT} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label htmlFor="TotalBill">Total Bill:</label>
            <input type="number" id="TotalBill" name="TotalBill" placeholder="Total Bill" value={formData.TotalBill} onChange={handleChange} />
          </div>
        </div>


        <h3>Bill Details</h3>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="UnitMay">Unit May:</label>
            <input type="number" id="UnitMay" name="UnitMay" placeholder="Unit May" value={formData.UnitMay} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label htmlFor="UnitJuly">Unit July:</label>
            <input type="number" id="UnitJuly" name="UnitJuly" placeholder="Unit July" value={formData.UnitJuly} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label htmlFor="UnitSep">Unit Sep:</label>
            <input type="number" id="UnitSep" name="UnitSep" placeholder="Unit Sep" value={formData.UnitSep} onChange={handleChange} />
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="AMay">Amount May:</label>
            <input type="number" id="AMay" name="AMay" placeholder="Amount May" value={formData.AMay} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label htmlFor="AJuly">Amount July:</label>
            <input type="number" id="AJuly" name="AJuly" placeholder="Amount July" value={formData.AJuly} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label htmlFor="ASep">Amount Sep:</label>
            <input type="number" id="ASep" name="ASep" placeholder="Amount Sep" value={formData.ASep} onChange={handleChange} />
          </div>
        </div>



        <button type="submit" className="button">Submit</button>
          </form>
        </div>
      </div>
    </>
  );
}

export default Form;


