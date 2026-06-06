import { Dialog } from 'primereact/dialog';
import EditCameraForm from '../../form/edit/EditCameraForm';
import ResetPasswordForm from '../../form/login/ResetPasswordForm';
import EditUserNameForm from '../../form/edit/EditUserNameForm';

export default function EditModel({ formName, visible, handleHideModel, header , cameraId }) {
    const allForms = {
        resetPassword: ResetPasswordForm,
        editUserName: EditUserNameForm,
        editCamera: EditCameraForm,
    };

    const SelectForm = allForms[formName];

    return (
        <div id="card-model">
            <Dialog 
                header={header} 
                visible={visible} 
                position={"center"} 
                style={{ width: '50vw' }} 
                breakpoints={{ '960px': '75vw', '641px': '100vw' }} 
                onHide={handleHideModel} 
                draggable={false} 
                resizable={false}
            >
                {SelectForm ? (
                    <SelectForm  cameraId={cameraId} handleHideModel={handleHideModel} />
                ) : (
                    <p className="text-center text-red-500">Form not found!</p>
                )}
            </Dialog>
        </div>
    );
}