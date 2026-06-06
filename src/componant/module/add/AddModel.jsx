
import { Dialog } from 'primereact/dialog';
import AddCameraForm from '../../form/add/AddCameraForm';
export default function AddModel({ visible , handleHideModel , header}) {
    

    return (
        <div id="card-model">
            <Dialog  header={header} visible={visible} position={"center"} style={{ width: '50vw'}}  breakpoints={{ '960px': '75vw', '641px': '100vw' }} onHide={handleHideModel}   draggable={false} resizable={false}>
                <AddCameraForm handleHideModel={handleHideModel}/>
            </Dialog>
        </div>
    )
}
        