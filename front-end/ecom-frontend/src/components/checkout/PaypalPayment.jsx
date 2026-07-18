import { Alert, AlertTitle } from '@mui/material'
import React from 'react'

const PaypalPayment = () => {
  return (
      <div className='h-96 flex justify-center items-center'>
          <Alert severity='warning' variant='filled' style={{maxWidth: "400px"}}>
              <AlertTitle>Paypal Unavailable</AlertTitle>
              Paypal payment is not available
          </Alert>
    </div>
  )
}

export default PaypalPayment