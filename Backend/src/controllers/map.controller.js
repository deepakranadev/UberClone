import express from 'express'
import { getAddressCoordinate } from '../services/maps.service.js'
import { validationResult } from 'express-validator';


export const getCoordinates = async (req, res, next) => {

    const errors = validationResult(req)
    if(!errors.isEmpty()){
        return res.status(400).json({errors:errors.array()})
    }

  const { address } = req.query;

  try {
    if (!address) {
      return res.status(400).json({ message: 'Address is required' });
    }

    const coordinates = await getAddressCoordinate(address);

    return res.status(200).json(coordinates);
  } catch (error) {
    console.error('Error fetching coordinates:', error.message);
    return res.status(500).json({ message: 'Internal server error' });
  }
};