import React, { useState } from "react";
import "./index.css";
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
    alert(`Phone number submitted: ${phoneNumber}`)
  };

  return (
    <div className="container">
      <h1>DGVCL BILL APPLICATION FORM</h1>
      <div className="container2">
      <form onSubmit={handleSubmit}>

        <h3>Customer Details</h3>
        Customer Name :<input type="text" name="Name" placeholder="Name" 
        value={formData.Name} onChange={handleChange} />

         Customer Address:<input type="text" name="Address" placeholder="Address" 
        value={formData.Address} onChange={handleChange} /> <br />

        City : <input type="text" name="City" placeholder="City" 
        value={formData.City} onChange={handleChange} />

        Census Code:<input type="number" name="CensusCode" placeholder="Census Code" 
        value={formData.CensusCode} onChange={handleChange} /> <br />

        Fedder code<input type="number" name="FeederCode" placeholder="Feeder Code" 
        value={formData.FeederCode} onChange={handleChange} />

        <h3>Bill Information</h3>

        SubDivisionName:<input type="text" name="SubDivisionName" placeholder="Sub Division" 
        value={formData.SubDivisionName} onChange={handleChange} />

        MobileNo:<input type="number" name="MobileNo" placeholder="Mobile No" 
        value={formData.MobileNo} onChange={handleChange} pattern="[0-9]{10}" 
        title="Phone number must be 10 digits"
        required/> <br />

        RouteCode<input type="number" name="RouteCode" placeholder="Route Code" 
        value={formData.RouteCode} onChange={handleChange} />
        BillMonth<input type="month" name="BillMonth" 
        value={formData.BillMonth} onChange={handleChange} /> <br />

        BillDate:<input type="date" name="BillDate" 
        value={formData.BillDate} onChange={handleChange} />

        DueDate:<input type="date" name="DueDate" 
        value={formData.DueDate} onChange={handleChange} />

        From Date  <input type="date" name="FromDate" 
        value={formData.FromDate} onChange={handleChange} /> <br />
        
        ToDate<input type="date" name="ToDate" 
        value={formData.ToDate} onChange={handleChange} /> <br />

        <h3>Meter Details</h3>
        
        ConsumerNo: <input type="text" name="ConsumerNo" placeholder="Consumer No" 
        value={formData.ConsumerNo} onChange={handleChange} />
        MeterNo: <input type="number" name="MeterNo" placeholder="Meter No" 
        value={formData.MeterNo} onChange={handleChange} /> <br />

        SecurityDeposite:<input type="number" name="SecurityDeposite" placeholder="Security Deposit" 
        value={formData.SecurityDeposite} onChange={handleChange} />
        Phase<input type="text" name="Phase" placeholder="Phase" value={formData.Phase} onChange={handleChange} /><br />
        MF<input type="number" name="MF" placeholder="MF" value={formData.MF} onChange={handleChange} />
        Max Demand<input type="number" name="MAXDemand" placeholder="Max Demand" value={formData.MAXDemand} onChange={handleChange} /> <br />
        Meter Rent Code<input type="number" name="MeterRentCode" placeholder="Meter Rent Code" value={formData.MeterRentCode} onChange={handleChange} />
        HP/KW<input type="number" name="HPKW" placeholder="HP/KW" value={formData.HPKW} onChange={handleChange} /> <br />

        <h3>Units</h3>
        Current Unit:<input type="number" name="CurrentReadingUnit" placeholder="Current Unit" value={formData.CurrentReadingUnit} onChange={handleChange} />
        Past Unit <input type="number" name="PastReadingUnit" placeholder="Past Unit" value={formData.PastReadingUnit} onChange={handleChange} /><br />
        Consumption<input type="number" name="ConsumptionUnit" placeholder="Consumption" value={formData.ConsumptionUnit} onChange={handleChange} /><br />

        <h3>Charges</h3>
        Fixed Charge<input type="number" name="FixedCharge" placeholder="Fixed Charge" value={formData.FixedCharge} onChange={handleChange} />
        Energy Charge<input type="number" name="EnergyCharge" placeholder="Energy Charge" value={formData.EnergyCharge} onChange={handleChange} /><br />
        FuelCharge:<input type="number" name=" FuelCharge" placeholder=" FuelCharge" value={formData. FuelCharge} onChange={handleChange} />
        ElectrictyDuty:<input type="number" name="ElectrictyDuty" placeholder="ElectrictyDuty" value={formData.ElectrictyDuty} onChange={handleChange} /><br />
        TMT:<input type="number" name="TMT" placeholder="TMT" value={formData.TMT} onChange={handleChange} />
        TotalBill:<input type="number" name="TotalBill" placeholder="TotalBill" value={formData.TotalBill} onChange={handleChange} /><br />


        <h3>Bill Details</h3>
        Unit MAY:<input type="number" name="UnitMay" placeholder="UnitMay" value={formData.UnitMay} onChange={handleChange} /><br />
        UnitJuly:<input type="number" name="UnitJuly" placeholder="UnitJuly" value={formData.UnitJuly} onChange={handleChange} />
          UnitSep:<input type="number" name="UnitSep" placeholder="UnitSep" value={formData.UnitSep} onChange={handleChange} /><br />
           Amount May:<input type="number" name="AMay" placeholder="AMay" value={formData.AMay} onChange={handleChange} />
            Amount July:<input type="number" name="AJuly" placeholder="AJuly" value={formData.AJuly} onChange={handleChange} /> <br />
             Amount Sep:<input type="number" name="ASep" placeholder="ASep" value={formData.ASep} onChange={handleChange} /><br />



        <button type="submit" className="button">Submit</button>
      </form>
      </div>
    </div>
  );
}

export default Form;


