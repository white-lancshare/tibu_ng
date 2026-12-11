exports.signUpTemplate=(fullName, otpCode)=>{
    return `
    <!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Verify your TIBU.ng account</title>
</head>
<body style="margin: 0; padding: 0; background-color: #f4f5f7; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #1f2937;">

  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color: #f4f5f7; padding: 32px 16px;">
    <tr>
      <td align="center">
        
        <!-- Main Container -->
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width: 480px; background-color: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);">
          
          <!-- Header -->
          <tr>
            <td style="padding: 28px 32px 20px; border-bottom: 1px solid #f0f0f0;">
              <span style="font-size: 22px; font-weight: 700; color: #16803c; letter-spacing: -0.5px;">TIBU.ng</span>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding: 28px 32px;">
              <h1 style="margin: 0 0 12px; font-size: 20px; font-weight: 600; color: #111827;">Verify your email address</h1>
              
              <p style="margin: 0 0 16px; font-size: 15px; line-height: 1.5; color: #4b5563;">
                Hi <strong>${fullName}</strong>,
              </p>

              <p style="margin: 0 0 24px; font-size: 15px; line-height: 1.5; color: #4b5563;">
                Welcome to TIBU.ng! Use the verification code below to complete your sign-up. This code will expire in <strong>10 minutes</strong>.
              </p>

              <!-- OTP Box -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin-bottom: 24px;">
                <tr>
                  <td align="center" style="background-color: #f0fdf4; border: 1px dashed #16803c; border-radius: 8px; padding: 18px;">
                    <span style="font-size: 32px; font-weight: 700; letter-spacing: 8px; color: #16803c; font-family: 'Courier New', Courier, monospace;">
                      ${otpCode}
                    </span>
                  </td>
                </tr>
              </table>

              <p style="margin: 0; font-size: 13px; line-height: 1.5; color: #6b7280;">
                If you didn’t create an account on TIBU.ng, you can safely ignore this email.
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding: 20px 32px; background-color: #f9fafb; border-top: 1px solid #f0f0f0; text-align: center;">
              <p style="margin: 0; font-size: 12px; color: #9ca3af;">
                &copy; 2026 TIBU.ng. All rights reserved.
              </p>
            </td>
          </tr>

        </table>
        <!-- End Main Container -->

      </td>
    </tr>
  </table>

</body>
</html>
    `
}