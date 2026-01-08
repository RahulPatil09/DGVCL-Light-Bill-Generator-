
import { jsPDF } from 'jspdf'
import { useLocation } from 'react-router-dom'
import logo from './logo.png'
import scanner from './scanner.png'

import logo2 from './logo2.jpg'
import React, { useRef } from 'react'
import html2canvas from 'html2canvas'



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
    <div ref={componentRef} className='maindiv'>
      
      <table border={1} className='mainTable' >
        <tbody>
          <tr>
           
            <td rowSpan={2} colSpan={2}><img src={logo} style={{}} height={200} width={180}alt="" className='' /></td>
            <td colSpan={9} style={{textAlign:'center'}}><h1 className='heading1'>Dakshin Gujarat Vij Comapny Limited </h1><br />
                 <h3 style={{marginTop:'-20px'}} >Reg Office : Urja Nana Varcha Road, Kapodra Surat, 305-006</h3> 
                 <h4 className='heading3'>CIN:U40102020003 GSTNO:23A10293303002 website:www.dgvcl.com</h4>
                 </td>
          </tr>
          
            <tr>
            <td colSpan={6} style={{textAlign:'center'}}>Electricity Consumtion Bill</td>
            <td colSpan={2} style={{textAlign:'center'}}>Helpline No</td>
           
          </tr>
          <tr>
            <td colSpan={5} rowSpan={8}  style={{fontFamily:'ui-monospace', fontSize:'large',}} className='Username'>
                 {Name}<br/> Address: {Address} <br /> City: {City} <br /> Census Code: {CensusCode} <br />  Feeder Code: {FeederCode}
            </td>
            <td width={500}> SubDivisionName </td>
            <td colSpan={2} width={200}>{SubDivisionName}</td>
            <td colSpan={2}>1234-12293-129 <br /></td>
            </tr>
            <tr>
              <td>Mobile No</td>
              <td width={200} colSpan={2}>{MobileNo}</td>
              <td rowSpan={7} colSpan={2} > <img src={scanner} alt="scanner" height={100} width={100} style={{marginLeft:'5px'}}/></td>
            </tr>
            <tr>
              <td>Route Code:</td>
              <td colSpan={2}>{RouteCode}</td>
            </tr>
            <tr>
             <td>Bill Month</td>
             <td colSpan={2}>{BillMonth}</td>
            </tr>
             
             <tr>
              <td>Bill Date</td>
              <td colSpan={2}>{BillDate}</td>
             </tr>

             <tr>
              <td>Due Date</td>
              <td colSpan={2}>{DueDate}</td>
             </tr>

             <tr>
              <td colSpan={3} style={{textAlign:'center'}}> Duration of Meter Reading</td>
             </tr>
             <tr>
              <td colSpan={3} width={400}>
                From Date : {FromDate} to Date {ToDate} 
              </td>
             </tr>
       
          <tr>
              <td colSpan={2}> Consumer No</td>
              <td >{ConsumerNo}</td>
              <td colSpan={2} style={{textAlign:'center'}}>Bill No</td>
              <td height={20}></td>
              <td style={{textAlign:'center'}}>ind.type</td>
              <td style={{textAlign:'center'}}>Secuity Deposit</td>
              <td style={{textAlign:'center'}}> Sensional Indicator</td>
              <td style={{textAlign:'center'}}>Days</td>
             </tr>
          <tr>
            <td colSpan={2}>Meter No:</td>
            <td>{MeterNo}</td>
            <td colSpan={2} style={{textAlign:'center'}}>Tarif</td>
            <td style={{textAlign:'center'}} >NRGP</td>
            <td></td>
            <td style={{textAlign:'center'}}>{SecurityDeposite}</td>
            <td></td>
            <td></td>
          </tr>
          <tr>
            <td style={{textAlign:'center'}}>Phase:</td>
            <td style={{textAlign:'center'}} width={70}>MF</td>
            <td style={{textAlign:'center'}}>Meter Status</td>
            <td style={{textAlign:'center'}}>MAX Demand</td>
            <td style={{textAlign:'center'}} width={300}>Feeder Code</td>
            <td style={{textAlign:'center'}}>Meter Rent Code</td>
            <td style={{textAlign:'center'}}>HP/KW</td>
            <td style={{textAlign:'center'}}>Lock IND</td>
            <td colSpan={2}style={{textAlign:'center'}}>Lock Days</td>
          </tr>
          <tr>
            <td style={{textAlign:'center'}} height={30} width={20}>{Phase}</td>
            <td style={{textAlign:'center'}} height={30} width={20}>{MF}</td>
            <td></td>
            <td style={{textAlign:'center'}}height={30} width={20}>{MAXDemand}</td>
            <td></td>
            <td style={{textAlign:'center'}}height={30} width={20}>{MeterRentCode}</td>
            <td style={{textAlign:'center'}}height={30} width={20}>{HPKW}</td>
            <td height={30} width={20}></td>
            <td colSpan={2}height={30} width={20}></td>
          </tr>
          <tr>
            <td colSpan={2} height={30} width={20}></td>
            <td style={{textAlign:'center'}}>Unit</td>
            <td style={{textAlign:'center'}}>Reactive Unit</td>
            <td style={{textAlign:'center'}}>Peak Unit</td>
            <td style={{textAlign:'center'}}>Off Peack Unit</td>
            <td style={{textAlign:'center'}}>Sr.No</td>
            <td style={{textAlign:'center'}}>Bill Details</td>
            <td colSpan={2 } style={{textAlign:'center'}}>Rs Ps</td>
          </tr>

          <tr>
            <td colSpan={2} height={30}> Current Reading</td>
            <td>{CurrentReadingUnit}</td>
            <td>{CurrentReadingReactiveUnit}</td>
            <td></td>
            <td>{OffPeakCurrentReadingUnit}</td>
            <td style={{textAlign:'center'}}>1.</td>
            <td >Fixed Charges</td>
            <td colSpan={2}>{ FixedCharge}</td>
          </tr>

          <tr>
            <td colSpan={2} height={30}>Past Reading</td>
            <td>{PastReadingUnit}</td>
            <td>{PastReadingReactiveUnit}</td>
            <td></td>
            <td>{OffPeakPastReadingUnit}</td>
            <td style={{textAlign:'center'}}>2.</td>
            <td>Energy Charges</td>
            <td colSpan={2}>{ EnergyCharge}</td>
          </tr>

          <tr>
            <td colSpan={2}> Consumption</td>
            <td>{ConsumptionUnit}</td>
            <td>{ConsumptionReactiveUnit}</td>
            <td></td>
            <td style={{textAlign:'center'}}>0</td>
            <td style={{textAlign:'center'}}>3</td>
            <td>Minimum charges/Ujala EMI </td>
            <td colSpan={2}>0.00</td>
          </tr>

          <tr>
            <td colSpan={2} height={30}>Bidirectional</td>
            <td style={{textAlign:'center'}}>Import</td>
            <td style={{textAlign:'center'}}>Export</td>
            <td style={{textAlign:'center'}}>{PeakBiDirectionalMeterUnit}</td>
            <td style={{textAlign:'center'}}>Export-Tod</td>
            <td style={{textAlign:'center'}}>4</td>
            <td style={{textAlign:'center'}}>Reactive charge</td>
            <td colSpan={2}style={{textAlign:'center'}}>0.00</td>
          </tr>


          <tr>
            <td colSpan={2} height={30}>Current Reading</td>
            <td>0</td>
            <td>0</td>
            <td></td>
            <td></td>
            <td style={{textAlign:'center'}}>5</td>
            <td>TOU Charge</td>
            <td colSpan={2}></td>
          </tr>

          <tr>
            <td colSpan={2}> Past Reading</td>
            <td>0</td>
            <td>0</td>
            <td></td>
            <td></td>
            <td style={{textAlign:'center'}}>6</td>
            <td>Fuel Charge @ 2.3</td>
            <td colSpan={2}>{FuelCharge}</td>
          </tr>

          <tr>
            <td colSpan={2} height={30}>Consumtion</td>
            <td>0</td>
            <td>0</td>
            <td></td>
            <td></td>
            <td style={{textAlign:'center'}}>7</td>
            <td>Electricty Duty</td>
            <td colSpan={2}>{ElectrictyDuty}</td>
          </tr>


          <tr>
            <td colSpan={2} height={30}></td>
            <td>Night Unit</td>
            <td>Solar Gen Units</td>
            <td></td>
            <td></td>
            <td style={{textAlign:'center'}}>8</td>
            <td>Meter Rent</td>
            <td colSpan={2}></td>
          </tr>



          <tr>
            <td colSpan={2}>Current Reading</td>
            <td>{NightUnitCurrentReadingUnit}</td>
            <td></td>
            <td colSpan={2} style={{textAlign:'center'}}>Max Demand</td>
           
            <td style={{textAlign:'center'}}>9</td>
            <td>Fuse disc Ammount</td>
            <td colSpan={2}>0.0</td>
          </tr>


          <tr>
            <td colSpan={2}>Past Reading</td>
            <td>{NightUnitPastReadingUnit}</td>
            <td>{SolarGenUnitsPastReading}</td>
            <td>off Peack Max Demand</td>
           <td>0</td>
            <td style={{textAlign:'center'}}>10</td>
            <td>DPC</td>
            <td colSpan={2}>0</td>
          </tr>


          
          <tr>
            <td colSpan={2}>Consumtion</td>
            <td></td>
            <td></td>
            <td>Night Max Demand</td>
           <td>0</td>
            <td style={{textAlign:'center'}}>11</td>
            <td>total Ammount</td>
            <td colSpan={2}>0</td>
          </tr>

           <tr>
            <td colSpan={2}>Ujala</td>
            <td>installment</td>
            <td> Ammount</td>
            <td>Temporry End Date</td>
           <td></td>
            <td style={{textAlign:'center'}}>12</td>
            <td>Priivsionl Bill</td>
            <td colSpan={2}>0.0</td>
          </tr>

          <tr>
            <td colSpan={2}>bulb</td>
            <td></td>
            <td></td>
            <td>ED Exemption Date</td>
           <td></td>
            <td style={{textAlign:'center'}}>13</td>
            <td>Discount/Rebate</td>
            <td colSpan={2}>0</td>
          </tr>


          <tr>
            <td colSpan={2}>Tube Light</td>
            <td></td>
            <td></td>
            <td>Recovarable deposite</td>
            <td></td>
            
            <td style={{textAlign:'center'}}>14</td>
            <td>Total Amount</td>
            <td colSpan={2}>{TMT}</td>
          </tr>

          <tr>
            <td colSpan={2} height={30}>fan</td>
            <td>  </td>
            <td></td>
            <td></td>
            <td></td>
            <td rowSpan={2} style={{textAlign:'center'}}>15</td>
            <td rowSpan={2}>Arreas AS On <br /> 01-10-2025</td>
            <td rowSpan={2} colSpan={2}> 2229.0</td>
          </tr>

          <tr>
            <td colSpan={2}> Total</td>
            <td></td>
            <td></td>
            <td> Solar Scheme</td>
            <td></td>
          </tr>

          <tr>
            <td colSpan={2}> total consumtion</td>
            <td>{TotalConsumption}</td>
            <td colSpan={2}> Total Comapny charge</td>
            <td>{TotalComapanyCharge}</td>
            <td style={{textAlign:'center'}}>16</td>
            <td>Solar Purchrchse Rate @ </td>
            <td colSpan={2}> 0.00</td>
          </tr>

          <tr>
            <td colSpan={2}> Average </td>
            <td>{Average}</td>
            <td colSpan={2}>Average Max.Demand</td>
            <td>{AaverageMaxDemand}</td>
            <td style={{textAlign:'center'}}>17</td>
            <td>solar Banking Charge</td>
            <td colSpan={2}>0.00</td>
          </tr>

          <tr>
            <td colSpan={2}>Advance Interesrt</td>
            <td>{0}</td>
            <td colSpan={2}>Advance Interest Date</td>
            <td></td>
            <td style={{textAlign:'center'}}>18</td>
            <td>Total Ammount</td>
            <td colSpan={2}>2997.0</td>
          </tr>

          <tr>
            <td colSpan={6} rowSpan={8}><img src={logo2} alt="" width={1000} height={400} style={{marginLeft:"20px"}}/></td>
            <td style={{textAlign:'center'}}>19</td>
            <td>govt.relif</td>
            <td colSpan={2}> 0.00</td>
          </tr>

          <tr>
            <td style={{textAlign:'center'}}>20</td>
            <td>total Amt</td>
            <td colSpan={2}> 2997</td>
          </tr>

          <tr>
            <td style={{textAlign:'center'}}>21</td>
            <td>total payment</td>
            <td colSpan={2}>0.00</td>
          </tr>

          <tr>
            <td style={{textAlign:'center'}}>22</td>
            <td>Adjusment</td>
            <td colSpan={2}>0.00</td>
          </tr>

           <tr>
            <td style={{textAlign:'center'}}>23</td>
            <td>Trrif/ffaass</td>
            <td colSpan={2}>0.00</td>
          </tr>

           <tr>
            <td style={{textAlign:'center'}}>24</td>
            <td>Total Bill</td>
            <td colSpan={2}>{TotalBill}</td>
          </tr>

          <tr>
            <td colSpan={2}>Theft Arrers</td>
            <td colSpan={2}>Ligition Arrerars</td>
          </tr>
          
          <tr>
            <td colSpan={2}>0.00</td>
            <td colSpan={2}>0.00</td>
          </tr>

          <tr>
            <td  colSpan={6} style={{textAlign:'center'}}> Details Of last three bills</td>
            <td colSpan={4} rowSpan={4}> Lorem, ipsum dolor sit amet consectetur adipisicing elit. Officia sed <br />
             aperiam facilis vel doloribus quos provident, et deserunt libero ad praesentium, eos repellendus <br />
             repudiandae consectetur! Debitis labore voluptatem at architecto?</td> 
           </tr>
           <tr>
            <td colSpan={2}>Month</td>
            <td width={300}>May</td>
            <td width={300}>july</td>
            <td colSpan={2}>Sepetember</td>
           </tr>

           <tr>
            <td colSpan={2}>Unit</td>
            <td>{ UnitMay}</td>
            <td>{UnitJuly}</td>
            <td colSpan={2}>{UnitSep}</td>
           </tr>

           <tr>
            <td colSpan={2}>Ammount</td>
            <td>{AMay}</td>
            <td>{AJuly}</td>
            <td colSpan={2}>{ASep}</td>
           </tr>

           <tr>
            <td colSpan={10} style={{textAlign:'center',fontFamily:'monospace'}}> This is a system genrated statment, so no signature is required. For further detiails please contatct our nearest subdivision</td>
           </tr>

        </tbody>
        
        

     
      <button onClick={handleDownloadPdf} style={{backgroundColor:'green', } }>
      Download PDF
    </button>

    </table>
  </div>
  )
}




export default Bill
