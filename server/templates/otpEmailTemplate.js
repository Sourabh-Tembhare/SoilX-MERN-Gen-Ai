exports.otpEmailTemplate = (otp) => {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>SoilX OTP Verification</title>
    <style>
        body, table, td, a {
            -webkit-text-size-adjust: 100%;
            -ms-text-size-adjust: 100%;
        }
        table, td {
            mso-table-lspace: 0pt;
            mso-table-rspace: 0pt;
            border-collapse: collapse;
        }
        img {
            -ms-interpolation-mode: bicubic;
            border: 0;
            height: auto;
            line-height: 100%;
            outline: none;
            text-decoration: none;
        }
        p {
            display: block;
            margin: 13px 0;
        }
        body {
            margin: 0;
            padding: 0;
            font-family: 'Arial', Helvetica, sans-serif;
            background-color: #f6f9fc;
            color: #333333;
            line-height: 1.6;
        }
        .container {
            max-width: 600px;
            margin: 0 auto;
            background-color: #ffffff;
            border-radius: 8px;
            overflow: hidden;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
        }
        .header {
            background: linear-gradient(135deg, #3BA55C 0%, #2C7744 100%);
            padding: 30px 20px;
            text-align: center;
        }
        .logo {
            color: #ffffff;
            font-size: 28px;
            font-weight: bold;
            margin: 0;
            letter-spacing: 1px;
        }
        .tagline {
            color: rgba(255, 255, 255, 0.85);
            font-size: 16px;
            margin: 10px 0 0;
        }
        .content {
            padding: 30px;
        }
        .otp-container {
            background-color: #f3fef5;
            border-radius: 6px;
            padding: 20px;
            text-align: center;
            margin: 25px 0;
            border: 1px solid #d4edda;
        }
        .otp-code {
            font-size: 32px;
            font-weight: bold;
            letter-spacing: 8px;
            color: #3BA55C;
            margin: 15px 0;
        }
        .timer {
            color: #e74c3c;
            font-weight: bold;
            margin: 10px 0;
        }
        .footer {
            background-color: #f1f3f4;
            padding: 20px;
            text-align: center;
            font-size: 12px;
            color: #666666;
        }
        .button {
            display: inline-block;
            background-color: #3BA55C;
            color: #ffffff;
            text-decoration: none;
            padding: 12px 30px;
            border-radius: 4px;
            font-weight: bold;
            margin: 20px 0;
        }
        .note {
            font-size: 14px;
            color: #555555;
            background-color: #fff9e6;
            padding: 12px;
            border-radius: 4px;
            border-left: 4px solid #ffc107;
        }
        .contact-info {
            background-color: #f0f7ff;
            padding: 15px;
            border-radius: 6px;
            margin: 20px 0;
            text-align: center;
        }
    </style>
</head>
<body>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" align="center">
        <tr>
            <td align="center" style="padding: 20px 0;">
                <table role="presentation" class="container" width="100%" cellspacing="0" cellpadding="0" border="0">
                    <tr>
                        <td class="header">
                            <h1 class="logo">SoilX</h1>
                            <p class="tagline">Smart Soil Analysis & Crop Recommendations</p>
                        </td>
                    </tr>
                    
                    <tr>
                        <td class="content">
                            <h2 style="margin-top: 0;">Verify Your Email Address</h2>
                            <p>You're almost ready to explore smart soil insights on <strong>SoilX</strong>! Use the One-Time Password (OTP) below to verify your identity:</p>
                            
                            <div class="otp-container">
                                <p>Your verification code is:</p>
                                <div class="otp-code">${otp}</div>
                                <div class="timer">This code expires in 5 minutes.</div>
                            </div>

                            <p>If you didn’t request this code, please ignore this email. For assistance, reach out to our support team.</p>
                            
                            <div class="contact-info">
                                <p><strong>Contact Us:</strong></p>
                                <p><a href="mailto:sourabhtembhare65@gmail.com" style="color: #3BA55C; text-decoration: none;">sourabhtembhare65@gmail.com</a></p>
                            </div>
                            
                            <div class="note">
                                <strong>Security Tip:</strong> Never share your OTP with anyone. SoilX will never ask for your password or OTP via email, phone, or text message.
                            </div>
                            
                            <p>Need help? <a href="[Support Link]" style="color: #3BA55C;">Contact our support team</a></p>
                        </td>
                    </tr>
                    
                    <tr>
                        <td class="footer">
                            <p>This email was sent by <strong>SoilX</strong></p>
                            <p>Created by Sourabh Tembhare</p>
                            <p>
                                <a href="[Unsubscribe Link]" style="color: #666666;">Unsubscribe</a> | 
                                <a href="[Privacy Policy]" style="color: #666666;">Privacy Policy</a> | 
                                <a href="[Terms of Service]" style="color: #666666;">Terms of Service</a>
                            </p>
                            <p>&copy; 2025 SoilX. All rights reserved.</p>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>
`;
};
