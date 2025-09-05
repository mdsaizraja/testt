import { Customer, DeliveryPartner } from "../../models/index.js";
export const updateUser = async (req, reply) => {
  try {
    const { userId } = req.user;
    const updateData = req.body;
    let user = await Customer.findById(
      userId || (await DeliveryPartner.findById(userId))
    );
    if (!user) {
      return reply.status(404).send({ message: " user not found", error });
    }
    let UserModel;
    if (user.role === "Customer") {
      UserModel = Customer;
    } else if (user.role === "DeliveryPartner") {
      userModel = DeliveryPartner;
    } else {
      return reply.status(400).send({ message: " Invalid User Role" });
    }
    const updatedUser=await UserModel.findByIdAndUpdate(
        userId,
        {$set:updateData},
        {new:true,runValidators:true}
    )
    
  } catch (error) {
    return reply.status(500).send({ message: " Failed to update user", error });
  }
};
