import { Candidate } from '../../domain/models/Candidate';
import { validateCandidateData } from '../validator';
import { Education } from '../../domain/models/Education';
import { WorkExperience } from '../../domain/models/WorkExperience';
import { Resume } from '../../domain/models/Resume';
import { Application } from '../../domain/models/Application';

export const addCandidate = async (candidateData: any) => {
    try {
        validateCandidateData(candidateData); // Validar los datos del candidato
    } catch (error: any) {
        throw new Error(error);
    }

    const candidate = new Candidate(candidateData); // Crear una instancia del modelo Candidate
    try {
        const savedCandidate = await candidate.save(); // Guardar el candidato en la base de datos (incluyendo educations y workExperiences via nested create)

        // Note: educations and workExperiences are already saved via Prisma's nested create in candidate.save()
        // No need to save them again here

        return savedCandidate;
    } catch (error: any) {
        if (error.code === 'P2002') {
            // Unique constraint failed on the fields: (`email`)
            throw new Error('The email already exists in the database');
        } else {
            throw error;
        }
    }
};

export const findCandidateById = async (id: number): Promise<Candidate | null> => {
    try {
        const candidate = await Candidate.findOne(id); // Cambio aquí: pasar directamente el id
        return candidate;
    } catch (error) {
        console.error('Error al buscar el candidato:', error);
        throw new Error('Error al recuperar el candidato');
    }
};

export const updateCandidateStage = async (id: number, applicationIdNumber: number, currentInterviewStep: number) => {
    try {
        const application = await Application.findOneByPositionCandidateId(applicationIdNumber, id);
        if (!application) {
            throw new Error('Application not found');
        }

        // Actualizar solo la etapa de la entrevista actual de la aplicación específica
        application.currentInterviewStep = currentInterviewStep;

        // Guardar la aplicación actualizada
        await application.save();

        return application;
    } catch (error: any) {
        throw new Error(error);
    }
};