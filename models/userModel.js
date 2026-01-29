// import mongoose from "mongoose";

// const userSchema = new mongoose.Schema({
//     name: {type: String, required: true},
//     email: {type: String, required: true, unique: true},
//     password: {type: String, required: true},
//     verifyOtp: {type: String, default: ''},
//     verifyOtpExpireAt: {type: Number, default: 0},
//     isAccountVerified: {type: Boolean, default: false},
//     resetOtp: {type: String, default: ''},
//     resetOtpExpireAt: {type: Number, default: 0},
// });

// const userModel = mongoose.model.user || mongoose.model('user', userSchema)

// export default userModel;

// import { DataTypes } from 'sequelize';
// import { sequelize } from '../config/mysql.js';

// const User = sequelize.define('User', {
//     id: {
//         type: DataTypes.INTEGER.UNSIGNED,
//         primaryKey: true,
//         autoIncrement: true
//     },
//     name: {
//         type: DataTypes.STRING(255),
//         allowNull: false
//     },
//     email: {
//         type: DataTypes.STRING(255),
//         unique: true,
//         allowNull: false,
//         validate: {
//             isEmail: true
//         }
//     },
//     password: {
//         type: DataTypes.STRING(255),
//         allowNull: false
//     },
//     is_account_verified: {
//         type: DataTypes.BOOLEAN,
//         defaultValue: false
//     },
//     verify_otp: {
//         type: DataTypes.STRING(10),
//         allowNull: true
//     },
//     verify_otp_expire_at: {
//         type: DataTypes.BIGINT,
//         allowNull: true
//     },
//     reset_otp: {
//         type: DataTypes.STRING(10),
//         allowNull: true
//     },
//     reset_otp_expire_at: {
//         type: DataTypes.BIGINT,
//         allowNull: true
//     }
// }, {
//     tableName: 'users',
//     timestamps: false // Set to true if you want createdAt/updatedAt
// });

// export default User;

import { DataTypes } from 'sequelize';
import { sequelize } from '../config/mysql.js';

const User = sequelize.define('User', {
    id: {
        type: DataTypes.INTEGER.UNSIGNED,
        primaryKey: true,
        autoIncrement: true
    },
    name: {
        type: DataTypes.STRING(255),
        allowNull: false
    },
    email: {
        type: DataTypes.STRING(255),
        unique: true,
        allowNull: false,
        validate: {
            isEmail: true
        }
    },
    password: {
        type: DataTypes.STRING(255),
        allowNull: false
    },
    verify_otp: {
        type: DataTypes.STRING(10),
        defaultValue: '',
        field: 'verify_otp'
    },
    verify_otp_expire_at: {
        type: DataTypes.BIGINT,
        defaultValue: 0,
        field: 'verify_otp_expire_at'
    },
    is_account_verified: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
        field: 'is_account_verified'
    },
    reset_otp: {
        type: DataTypes.STRING(10),
        defaultValue: '',
        field: 'reset_otp'
    },
    reset_otp_expire_at: {
        type: DataTypes.BIGINT,
        defaultValue: 0,
        field: 'reset_otp_expire_at'
    }
}, {
    tableName: 'users',
    timestamps: false,
    // Add getters for camelCase access
    getterMethods: {
        verifyOtp() {
            return this.verify_otp;
        },
        verifyOtpExpireAt() {
            return this.verify_otp_expire_at;
        },
        isAccountVerified() {
            return this.is_account_verified;
        },
        resetOtp() {
            return this.reset_otp;
        },
        resetOtpExpireAt() {
            return this.reset_otp_expire_at;
        }
    },
    // Add setters for camelCase assignment
    setterMethods: {
        verifyOtp(value) {
            this.setDataValue('verify_otp', value);
        },
        verifyOtpExpireAt(value) {
            this.setDataValue('verify_otp_expire_at', value);
        },
        isAccountVerified(value) {
            this.setDataValue('is_account_verified', value);
        },
        resetOtp(value) {
            this.setDataValue('reset_otp', value);
        },
        resetOtpExpireAt(value) {
            this.setDataValue('reset_otp_expire_at', value);
        }
    }
});

export default User;