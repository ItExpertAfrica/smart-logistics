const Delivery = require('./models/Delivery');

const typeDefs = `#graphql
  type Location {
    lat: Float!
    lng: Float!
    timestamp: String!
  }

  type Delivery {
    id: ID!
    orderId: String!
    status: String!
    locationHistory: [Location]
    createdAt: String!
    updatedAt: String!
  }

  type Query {
    trackingHistory(deliveryId: ID!): Delivery
    allDeliveries: [Delivery]
  }

  type Mutation {
    createDelivery(orderId: String!): Delivery
    updateStatus(deliveryId: ID!, status: String!, lat: Float, lng: Float): Delivery
  }
`;

const resolvers = {
  Query: {
    trackingHistory: async (_, { deliveryId }) => {
      return await Delivery.findById(deliveryId);
    },
    allDeliveries: async () => {
      return await Delivery.find().sort({ createdAt: -1 });
    }
  },
  Mutation: {
    createDelivery: async (_, { orderId }) => {
      const newDelivery = new Delivery({ orderId });
      return await newDelivery.save();
    },
    updateStatus: async (_, { deliveryId, status, lat, lng }) => {
      const delivery = await Delivery.findById(deliveryId);
      if (!delivery) throw new Error('Delivery not found');
      
      delivery.status = status;
      delivery.updatedAt = new Date();
      
      if (lat !== undefined && lng !== undefined) {
        delivery.locationHistory.push({ lat, lng, timestamp: new Date() });
      }
      
      return await delivery.save();
    }
  }
};

module.exports = { typeDefs, resolvers };
