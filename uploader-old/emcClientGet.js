require('dotenv').config()
const { MediaConvertClient } = require("@aws-sdk/client-mediaconvert");

const REGION = process.env.REGION;
const credentials = {
      accessKeyId: process.env.ACCESS_KEY,
      secretAccessKey: process.env.SECRET_KEY
};

const emcClientGet = new MediaConvertClient({ 
    region: REGION,
    credentials
 });
module.exports = emcClientGet;