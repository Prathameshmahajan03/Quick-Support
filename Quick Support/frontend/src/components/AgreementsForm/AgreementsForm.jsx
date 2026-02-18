import React from 'react'
import './AgreementsForm.css'

function AgreementsForm() {
  return (
  
      <div className='agreement' id='agreement'>
        <div className='p-heading'>Quick Support Rent Agreement</div>
        <hr/>
        <div className='agreement-details'>
          <h4>1. Duration of Agreement</h4>
          <p>The agreement will commence on [Start Date] and will terminate on [End Date] unless extended by mutual agreement.</p>
          <h4>2. Services Provided</h4>
          <p>The Service Provider agrees to provide the following services:(Details of services to be provided)</p>
          <h4>3. Payment Terms</h4>
          <p>The Client agrees to pay a total amount of [Amount in currency] for the rental services provided during the agreement period. Payment is due as follows:
            (Describe payment schedule, e.g., upfront, installments, or at the end of the term).</p>
          <h4>4. Responsibilities of the Service Provider</h4>
          <p>The Service Provider agrees to:
            Deliver support services as described in this agreement.
            Ensure all services are provided in a timely and professional manner.</p>
          <h4>6. Termination</h4>
          <p>Either party may terminate this agreement by giving a written notice of ______ days. Upon termination, all services and responsibilities will cease, and any remaining payments or refunds will be processed.</p>
          <h4>7. Amendments</h4>
          <p>This Agreement may only be amended or modified through written consent of both parties.</p>
        </div>
      </div>
  
  )
}

export default AgreementsForm
