// import bcrypt from 'bcryptjs';
// import jwt from 'jsonwebtoken';
// import userModel from '../models/userModel.js';
// import transporter from '../config/nodeMailer.js';


// export const register = async (req, res) => {
//     const { name, email, password } = req.body;

//     if (!name || !email || !password) {
//         return res.json({ success: false, message: 'Please fill All Details.' })
//     }

//     try {

//         //existing user check krna
//         const existingUser = await userModel.findOne({ email })

//         if (existingUser) {
//             return res.json({ success: false, message: " User Already Exists" });
//         }

//         //password ko encrypt krna
//         const hashedPassword = await bcrypt.hash(password, 5);

//         //user create aur save karna
//         const user = new userModel({ name, email, password: hashedPassword });
//         await user.save();

//         const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });

//         res.cookie('token', token, {
//             httpOnly: true,
//             secure: process.env.NODE_ENV === 'production',
//             sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
//             maxAge: 7 * 24 * 60 * 60 * 1000
//         })

//         //sending email when user get online
//         const mailOptions = {
//             from: process.env.SENDER_EMAIL,
//             to: email,
//             subject: 'WELCOME TO ASP CRICKET',
//             text: `welcome to ASP Cricket, Your Account has been Created with Email Id: ${email}`
//         }

//         await transporter.sendMail(mailOptions);

//         return res.json({ success: true })

//     } catch (error) {
//         res.json({ success: false, message: error.message })
//     }
// }

// export const login = async (req, res) => {
//     const { email, password } = req.body;

//     if (!email) {
//         return res.json({ success: false, message: "Email is required" })
//     }

//     if (!password) {
//         return res.json({ success: false, message: "Password is required" })
//     }

//     try {

//         const user = await userModel.findOne({ email });

//         if (!user) {
//             return res.json({ success: false, message: "User Doesn't Exist" })
//         }

//         const isMatch = await bcrypt.compare(password, user.password);

//         if (!isMatch) {
//             return res.json({ success: false, message: "Invalid Password" })
//         }

//         const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });

//         res.cookie('token', token, {
//             httpOnly: true,
//             secure: process.env.NODE_ENV === 'production',
//             sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
//             maxAge: 7 * 24 * 60 * 60 * 1000
//             // maxAge: 10 * 1000
//         });

//         return res.json({ success: true })

//     } catch (error) {
//         return res.json({ success: false, message: error.meggage })
//     }
// }

// export const logout = async (req, res) => {
//     try {
//         res.clearCookie('token', {
//             httpOnly: true,
//             secure: process.env.NODE_ENV === 'production',
//             sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
//             // maxAge: 7 * 24 * 60 * 60 * 1000
//         })

//         return res.json({ success: true, message: "Logged Out" })

//     } catch (error) {
//         return res.json({ success: false, message: error.message })
//     }
// }

// export const sendVerifyOtp = async (req, res) => {
//     try {
//         const { userId } = req.body;

//         const user = await userModel.findById(userId);

//         if (user.isAccountVerified) {
//             return res.json({ success: false, message: "Account Already Verified" });
//         }

//         const otp = String(Math.floor(100000 + Math.random() * 900000));

//         user.verifyOtp = otp;
//         user.verifyOtpExpireAt = Date.now() + 24 * 60 * 60 * 1000;

//         await user.save();

//         const mailOption = {
//             from: process.env.SENDER_EMAIL,
//             to: user.email,
//             subject: 'Account Verification OTP',
//             text: `Your OTP is ${otp}. Verify Your Account using this OTP.`
//         };

//         await transporter.sendMail(mailOption);

//         return res.json({ success: true, message: 'Verification OTP sent Successfully' });

//     } catch (error) {
//         console.error('Error in sendVerifyOtp:', error); // Add logging
//         return res.json({ success: false, message: error.message });
//     }
// };

// export const verifyEmail = async (req, res) => {
//     const { userId, otp } = req.body;
//     if (!userId || !otp) {
//         return res.json({ success: false, message: 'Missing Details' });
//     }

//     try {

//         const user = await userModel.findById(userId);

//         if (!user) {
//             return res.json({ success: false, message: 'User Not Found' })
//         }

//         if (user.verifyOtp === '' || user.verifyOtp !== otp) {
//             return res.json({ success: false, message: 'Invalid Otp' })
//         }

//         if (user.verifyOtpExpireAt < Date.now()) {
//             return res.json({ success: false, message: 'OTP Expired' })
//         }

//         user.isAccountVerified = true;
//         user.verifyOtp = '';
//         user.verifyOtpExpireAt = 0;

//         await user.save();

//         const mailOption = {
//             from: process.env.SENDER_EMAIL,
//             to: user.email,
//             subject: 'Account verified',
//             text: `Your account ${userId} has been verified successfully.`
//         }

//         await transporter.sendMail(mailOption);

//         return res.json({ success: true, message: 'Email verified Successfully' })

//     } catch (error) {
//         return res.json({ success: false, message: error.message })
//     }
// }

// export const isAuthenticated = async (req, res) => {
//     try {
//         return res.json({ success: true })
//     } catch (error) {
//         return res.json({ success: false, message: error.message })

//     }
// }

// export const sendResetOtp = async (req, res) => {
//     const { email } = req.body;

//     if (!email) {
//         return res.json({ success: false, message: 'Email is Required' })
//     }

//     try {
//         const user = await userModel.findOne({ email });
//         if (!user) {
//             return res.json({ success: false, message: 'user not found' })
//         }
//         const otp = String(Math.floor(100000 + Math.random() * 900000));

//         user.resetOtp = otp;
//         user.resetOtpExpireAt = Date.now() + 15 * 60 * 1000

//         await user.save();

//         const mailOption = {
//             from: process.env.SENDER_EMAIL,
//             to: user.email,
//             subject: 'OTP reset',
//             text: `Your OTP to reset your password is ${otp}. Reset Your Account using this OTP.`
//         }

//         await transporter.sendMail(mailOption);

//         return res.json({ success: true, message: 'Reset OTP sent Successfully' })

//     } catch (error) {
//         return res.json({ success: false, message: error.message })
//     }
// }

// export const resetPassword = async (req, res) => {
//     const { email, otp, newPassword } = req.body;

//     if (!email || !otp || !newPassword) {
//         return res.json({ success: false, message: 'credential required' })
//     }
//     try {
//         const user = await userModel.findOne({ email });
//         if (!user) {
//             return res.json({ success: false, message: 'User not found' })
//         }

//         if (user.resetOtp === "" || user.resetOtp !== otp) {
//             return res.json({ success: false, message: 'invalid OTP' })
//         }

//         if (user.resetOtpExpireAt < Date.now()) {
//             return res.json({ success: false, message: 'OTP Expired' })
//         }

//         const hashedPassword = await bcrypt.hash(newPassword, 10);

//         user.password = hashedPassword;
//         user.resetOtp = '';
//         user.resetOtpExpireAt = 0;

//         await user.save();

//         const mailOption = {
//             from: process.env.SENDER_EMAIL,
//             to: user.email,
//             subject: 'Password Reset',
//             text: `Your password has been changed successfully`
//         }

//         await transporter.sendMail(mailOption);

//         return res.json({ success: true, message: 'Password Changed Successfully' })


//     } catch (error) {
//         return res.json({ success: false, message: error.message })
//     }
// }


import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import userModel from '../models/userModel.js';
import transporter from '../config/nodeMailer.js';


export const register = async (req, res) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.json({ success: false, message: 'Please fill All Details.' })
    }

    try {

        //existing user check krna
        const existingUser = await userModel.findOne({ where: { email } })

        if (existingUser) {
            return res.json({ success: false, message: " User Already Exists" });
        }

        //password ko encrypt krna
        const hashedPassword = await bcrypt.hash(password, 5);

        //user create aur save karna
        const user = await userModel.create({ name, email, password: hashedPassword });

        const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '7d' });

        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000
        })

        //sending email when user get online
        const mailOptions = {
            from: process.env.SENDER_EMAIL,
            to: email,
            subject: 'WELCOME TO ASP CRICKET',
            text: `welcome to ASP Cricket, Your Account has been Created with Email Id: ${email}`
        }

        await transporter.sendMail(mailOptions);

        return res.json({ success: true })

    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}

export const login = async (req, res) => {
    const { email, password } = req.body;

    if (!email) {
        return res.json({ success: false, message: "Email is required" })
    }

    if (!password) {
        return res.json({ success: false, message: "Password is required" })
    }

    try {

        const user = await userModel.findOne({ where: { email } });

        if (!user) {
            return res.json({ success: false, message: "User Doesn't Exist" })
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.json({ success: false, message: "Invalid Password" })
        }

        const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '7d' });

        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        return res.json({ success: true })

    } catch (error) {
        return res.json({ success: false, message: error.message })
    }
}

export const logout = async (req, res) => {
    try {
        res.clearCookie('token', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
        })

        return res.json({ success: true, message: "Logged Out" })

    } catch (error) {
        return res.json({ success: false, message: error.message })
    }
}

export const sendVerifyOtp = async (req, res) => {
    try {
        const { userId } = req.body;

        const user = await userModel.findByPk(userId);

        if (!user) {
            return res.json({ success: false, message: "User Not Found" });
        }

        if (user.isAccountVerified) {
            return res.json({ success: false, message: "Account Already Verified" });
        }

        const otp = String(Math.floor(100000 + Math.random() * 900000));

        user.verifyOtp = otp;
        user.verifyOtpExpireAt = Date.now() + 24 * 60 * 60 * 1000;

        await user.save();

        const mailOption = {
            from: process.env.SENDER_EMAIL,
            to: user.email,
            subject: 'Account Verification OTP',
            text: `Your OTP is ${otp}. Verify Your Account using this OTP.`
        };

        await transporter.sendMail(mailOption);

        return res.json({ success: true, message: 'Verification OTP sent Successfully' });

    } catch (error) {
        console.error('Error in sendVerifyOtp:', error);
        return res.json({ success: false, message: error.message });
    }
};

export const verifyEmail = async (req, res) => {
    const { userId, otp } = req.body;
    if (!userId || !otp) {
        return res.json({ success: false, message: 'Missing Details' });
    }

    try {

        const user = await userModel.findByPk(userId);

        if (!user) {
            return res.json({ success: false, message: 'User Not Found' })
        }

        if (user.verifyOtp === '' || user.verifyOtp !== otp) {
            return res.json({ success: false, message: 'Invalid Otp' })
        }

        if (user.verifyOtpExpireAt < Date.now()) {
            return res.json({ success: false, message: 'OTP Expired' })
        }

        user.isAccountVerified = true;
        user.verifyOtp = '';
        user.verifyOtpExpireAt = 0;

        await user.save();

        const mailOption = {
            from: process.env.SENDER_EMAIL,
            to: user.email,
            subject: 'Account verified',
            text: `Your account ${userId} has been verified successfully.`
        }

        await transporter.sendMail(mailOption);

        return res.json({ success: true, message: 'Email verified Successfully' })

    } catch (error) {
        return res.json({ success: false, message: error.message })
    }
}

export const isAuthenticated = async (req, res) => {
    try {
        return res.json({ success: true })
    } catch (error) {
        return res.json({ success: false, message: error.message })

    }
}

export const sendResetOtp = async (req, res) => {
    const { email } = req.body;

    if (!email) {
        return res.json({ success: false, message: 'Email is Required' })
    }

    try {
        const user = await userModel.findOne({ where: { email } });
        if (!user) {
            return res.json({ success: false, message: 'user not found' })
        }
        const otp = String(Math.floor(100000 + Math.random() * 900000));

        user.resetOtp = otp;
        user.resetOtpExpireAt = Date.now() + 15 * 60 * 1000

        await user.save();

        const mailOption = {
            from: process.env.SENDER_EMAIL,
            to: user.email,
            subject: 'OTP reset',
            text: `Your OTP to reset your password is ${otp}. Reset Your Account using this OTP.`
        }

        await transporter.sendMail(mailOption);

        return res.json({ success: true, message: 'Reset OTP sent Successfully' })

    } catch (error) {
        return res.json({ success: false, message: error.message })
    }
}

export const resetPassword = async (req, res) => {
    const { email, otp, newPassword } = req.body;

    if (!email || !otp || !newPassword) {
        return res.json({ success: false, message: 'credential required' })
    }
    try {
        const user = await userModel.findOne({ where: { email } });
        if (!user) {
            return res.json({ success: false, message: 'User not found' })
        }

        if (user.resetOtp === "" || user.resetOtp !== otp) {
            return res.json({ success: false, message: 'invalid OTP' })
        }

        if (user.resetOtpExpireAt < Date.now()) {
            return res.json({ success: false, message: 'OTP Expired' })
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);

        user.password = hashedPassword;
        user.resetOtp = '';
        user.resetOtpExpireAt = 0;

        await user.save();

        const mailOption = {
            from: process.env.SENDER_EMAIL,
            to: user.email,
            subject: 'Password Reset',
            text: `Your password has been changed successfully`
        }

        await transporter.sendMail(mailOption);

        return res.json({ success: true, message: 'Password Changed Successfully' })


    } catch (error) {
        return res.json({ success: false, message: error.message })
    }
}