import { jsPDF } from 'jspdf'
import { useLocation } from 'react-router-dom'
import logo from './logo.png'
import scanner from './scanner.png'
import img3 from './img3.jpg'

import logo2 from './logo2.jpg'
import React, { useRef } from 'react'
import html2canvas from 'html2canvas'
import './style.css'



function Bill() {
    
  const componentRef = useRef();

  const handleDownloadPdf = () => {
    const input = componentRef.current;
    if (input) {
      
      html2canvas(input).then((canvas) => {
        const imgData = canvas.toDataURL('image/png');
        
        const pdfWidth = input.offsetWidth;
        const pdfHeight = input.offsetHeight;

        
        const doc = new jsPDF('p', 'px', [pdfWidth, pdfHeight]); 

       
        doc.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);

        
        doc.save('component-download.pdf');
      });
    }
  }
  

  const location = useLocation();
  const { 
    
    Name, Address, City, CensusCode, FeederCode,

    SubDivisionName,
    MobileNo,
    RouteCode,
    BillMonth,
    BillDate,
    DueDate,
    FromDate,
    ToDate,

    ConsumerNo,
    MeterNo,
    SecurityDeposite,
    Phase,
    MF,
    MAXDemand,
    MeterRentCode,
    HPKW,

    CurrentReadingUnit,
    PastReadingUnit,
    ConsumptionUnit,

    CurrentReadingReactiveUnit,
    PastReadingReactiveUnit,
    ConsumptionReactiveUnit,

    PeakBiDirectionalMeterUnit,

    OffPeakCurrentReadingUnit,
    OffPeakPastReadingUnit,
    OffPeakConsumptionUnit,

    NightUnitCurrentReadingUnit,
    NightUnitPastReadingUnit,

    SolarGenUnitsPastReading,

    TotalConsumption,
    Average,
    AdvanceInterest,
    TotalComapanyCharge,
    AaverageMaxDemand,

    FixedCharge,
    EnergyCharge,
     
    FuelCharge,
    ElectrictyDuty,
    TMT,
    TotalBill,
   
    UnitMay,
    UnitJuly,
    UnitSep,
    AMay,
    AJuly,
    ASep
  
  } = location.state;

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
      <div className="maindiv">
        <div className="bill-container">
          {/* Bill Header */}
          <div className="bill-header">
            <h2 className="bill-title">Dakshin Gujarat Vij Company Limited</h2>
            <p className="bill-subtitle">Electricity Consumption Bill</p>
          </div>

          {/* Bill Content */}
          <div ref={componentRef} className="bill-content">
            <div className="bill-container">
              {/* Bill Header */}
              <div className="bill-header-section">
                <div className="bill-header-top">
                  <div className="company-info">
                    <img src={logo} alt="Company Logo" className="company-logo" />
                    <div>
                      <h2 className="company-name">Dakshin Gujarat Vij Company Limited</h2>
                      <p className="company-address">Reg Office: Urja Nana Varcha Road, Kapodra Surat, 395006</p>
                      <p className="company-details">CIN: U40102020003 | GST: 23A10293303002 | www.dgvcl.com</p>
                    </div>
                  </div>
                  <div className="bill-meta">
                    <h1 className="bill-title">ELECTRICITY BILL</h1>
                    <div className="bill-dates">
                      <p><strong>Bill Number:</strong> {BillMonth || "2024-001"}</p>
                      <p><strong>Bill Date:</strong> {BillDate || new Date().toLocaleDateString()}</p>
                      <p><strong>Due Date:</strong> {DueDate || "N/A"}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Customer Information Section */}
              <div className="customer-section">
                <h3 className="section-title">Customer Information</h3>
                <div className="customer-info-grid">
                  <div className="info-item">
                    <label>Customer Name:</label>
                    <span>{Name || "N/A"}</span>
                  </div>
                  <div className="info-item">
                    <label>Meter Number:</label>
                    <span>{MeterNo || "N/A"}</span>
                  </div>
                  <div className="info-item">
                    <label>Consumer Number:</label>
                    <span>{ConsumerNo || "N/A"}</span>
                  </div>
                  <div className="info-item">
                    <label>Mobile Number:</label>
                    <span>{MobileNo || "N/A"}</span>
                  </div>
                  <div className="info-item full-width">
                    <label>Address:</label>
                    <span>{Address || "N/A"}, {City || "N/A"}</span>
                  </div>
                  <div className="info-item">
                    <label>Billing Period:</label>
                    <span>{FromDate || "N/A"} to {ToDate || "N/A"}</span>
                  </div>
                  <div className="info-item">
                    <label>Sub Division:</label>
                    <span>{SubDivisionName || "N/A"}</span>
                  </div>
                </div>
              </div>

              {/* Consumption Details Table */}
              <div className="consumption-section">
                <h3 className="section-title">Consumption Details</h3>
                <table className="consumption-table">
                  <thead>
                    <tr>
                      <th>Description</th>
                      <th>Units Consumed</th>
                      <th>Rate Per Unit</th>
                      <th>Amount (₹)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Current Reading Units</td>
                      <td>{CurrentReadingUnit || "0"}</td>
                      <td>₹{EnergyCharge ? (EnergyCharge / (ConsumptionUnit || 1)).toFixed(2) : "0.00"}</td>
                      <td>₹{EnergyCharge || "0.00"}</td>
                    </tr>
                    <tr>
                      <td>Past Reading Units</td>
                      <td>{PastReadingUnit || "0"}</td>
                      <td>-</td>
                      <td>-</td>
                    </tr>
                    <tr>
                      <td>Total Consumption</td>
                      <td className="highlight">{ConsumptionUnit || "0"}</td>
                      <td>-</td>
                      <td>-</td>
                    </tr>
                    <tr>
                      <td>Fixed Charges</td>
                      <td>-</td>
                      <td>-</td>
                      <td>₹{FixedCharge || "0.00"}</td>
                    </tr>
                    <tr>
                      <td>Fuel Charges</td>
                      <td>-</td>
                      <td>-</td>
                      <td>₹{FuelCharge || "0.00"}</td>
                    </tr>
                    <tr>
                      <td>Electricity Duty</td>
                      <td>-</td>
                      <td>-</td>
                      <td>₹{ElectrictyDuty || "0.00"}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Bill Summary Section */}
              <div className="summary-section">
                <h3 className="section-title">Bill Summary</h3>
                <div className="summary-grid">
                  <div className="summary-left">
                    <div className="summary-item">
                      <label>Total Units Consumed:</label>
                      <span>{ConsumptionUnit || "0"} Units</span>
                    </div>
                    <div className="summary-item">
                      <label>Average Consumption:</label>
                      <span>{Average || "0"} Units/Day</span>
                    </div>
                    <div className="summary-item">
                      <label>Security Deposit:</label>
                      <span>₹{SecurityDeposite || "0.00"}</span>
                    </div>
                  </div>
                  <div className="summary-right">
                    <div className="amount-calculation">
                      <div className="calc-item">
                        <label>Subtotal:</label>
                        <span>₹{(parseFloat(FixedCharge || 0) + parseFloat(EnergyCharge || 0) + parseFloat(FuelCharge || 0) + parseFloat(ElectrictyDuty || 0)).toFixed(2)}</span>
                      </div>
                      <div className="calc-item">
                        <label>Taxes & Other Charges:</label>
                        <span>₹{(parseFloat(TMT || 0) - (parseFloat(FixedCharge || 0) + parseFloat(EnergyCharge || 0) + parseFloat(FuelCharge || 0) + parseFloat(ElectrictyDuty || 0))).toFixed(2)}</span>
                      </div>
                      <div className="calc-item total-amount">
                        <label>Total Amount:</label>
                        <span>₹{TotalBill || "0.00"}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Previous Bills History */}
              {(UnitMay || UnitJuly || UnitSep) && (
                <div className="history-section">
                  <h3 className="section-title">Previous Three Months History</h3>
                  <table className="history-table">
                    <thead>
                      <tr>
                        <th>Month</th>
                        <th>Units Consumed</th>
                        <th>Amount (₹)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {UnitMay && (
                        <tr>
                          <td>May</td>
                          <td>{UnitMay}</td>
                          <td>₹{AMay || "0.00"}</td>
                        </tr>
                      )}
                      {UnitJuly && (
                        <tr>
                          <td>July</td>
                          <td>{UnitJuly}</td>
                          <td>₹{AJuly || "0.00"}</td>
                        </tr>
                      )}
                      {UnitSep && (
                        <tr>
                          <td>September</td>
                          <td>{UnitSep}</td>
                          <td>₹{ASep || "0.00"}</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Footer Section */}
              <div className="bill-footer">
                <div className="footer-content">
                  <div className="footer-left">
                    <h4>Payment Information</h4>
                    <p>Please pay the bill before the due date to avoid late payment charges.</p>
                    <p>Payment modes: Online, Cash, Cheque, or Demand Draft</p>
                  </div>
                  <div className="footer-right">
                    <div className="qr-code">
                      <img src={scanner} alt="QR Code" className="qr-image" />
                      <p>Scan to pay</p>
                    </div>
                  </div>
                </div>
                <div className="footer-note">
                  <p><strong>Thank You!</strong> For choosing DGVCL as your electricity provider.</p>
                  <p className="system-note">This is a system-generated bill. No signature required.</p>
                  <p>For any queries, please contact our nearest subdivision office.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Download Button */}
        <button onClick={handleDownloadPdf} className="Button1">
          Download PDF
        </button>
      </div>
    </>
  )
}




export default Bill
