import { Category } from "../../models/index.js";

export const getAllCategories = async (req,reply) => {
    try{
        const categories = await Category.find();
        return reply.send(categories);
    }catch(error){
         return reply.code(500).send({ message: " An error occurred", error });
    }
}

export const createCategory = async (req, reply) => {
    try {
        const { name, description } = req.body;
        const newCategory = new Category({ name, description });
        await newCategory.save();
        return reply.code(201).send(newCategory);
    } catch (error) {
        return reply.code(500).send({ message: "An error occurred", error });
    }
};

export const updateCategory = async (req, reply) => {
    try {
        const { categoryId } = req.params;
        const { name, description } = req.body;

        const updatedCategory = await Category.findByIdAndUpdate(
            categoryId,
            { name, description },
            { new: true }
        );

        if (!updatedCategory) {
            return reply.code(404).send({ message: "Category not found" });
        }

        return reply.send(updatedCategory);
    } catch (error) {
        return reply.code(500).send({ message: "An error occurred", error });
    }
};

export const deleteCategory = async (req, reply) => {
    try {
        const { categoryId } = req.params;

        const deletedCategory = await Category.findByIdAndDelete(categoryId);

        if (!deletedCategory) {
            return reply.code(404).send({ message: "Category not found" });
        }

        return reply.send({ message: "Category deleted successfully" });
    } catch (error) {
        return reply.code(500).send({ message: "An error occurred", error });
    }
};
