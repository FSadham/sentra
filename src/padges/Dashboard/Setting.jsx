
import React, { useCallback, useState } from 'react';
import Navbar from '../../componant/common/Navbar';
import { AiOutlineUser, AiOutlineSound } from "react-icons/ai";
import { IoMdNotificationsOutline } from "react-icons/io";
import { IoCameraOutline } from "react-icons/io5";
import { LuKey } from "react-icons/lu";
import Header from '../../componant/settingCard/Header';
import SettingCard from '../../componant/settingCard/SettingCard';
import { useSelector } from 'react-redux';
import EditModel from '../../componant/module/edit/EditModel';

function Setting() {
    const {user} = useSelector((state)=> state.profile)
    const [visible , setVisible] = useState(false);
    const [formName , setFormName] = useState("");
    const [header , setHeader] = useState("");
    const handleHideModel = useCallback(()=>{
        setVisible(false)
    },[])
    
    const handleShowModel = useCallback((name , header)=>{
        setVisible(true);
        setFormName(name);
        setHeader(header);
    },[])
    const settingsData = [
        {
            sectionTitle: "User",
            cards: [
                {
                    id: "user-1",
                    title:user?.name || "User Name",
                    text: user?.email || "Email@example.com",
                    icon: <AiOutlineUser className='text-3xl' />,
                    cardname: "user",
                    section: "User",
                    onClick: () => handleShowModel("editUserName" , "Edit Name")
                },
            ]
        },
        {
            sectionTitle: "Preferences",
            cards: [
                {
                    id: "notif-1",
                    title: "Enable Notifications",
                    text: "Receive incident alerts",
                    icon: <IoMdNotificationsOutline className='text-2xl' />,
                    cardname: "notification",
                    section: "Preferences"
                },
                {
                    id: "sound-1",
                    title: "Enable Incident Sounds",
                    text: "Play alert sounds",
                    icon: <AiOutlineSound className='text-2xl' />,
                    cardname: "sound",
                    section: "Preferences"
                }
            ]
        },
        {
            sectionTitle: "Management",
            cards: [
                {
                    id: "cam-1",
                    title: "Manage Cameras",
                    path: "/dashboard/setting/edit-Camera",
                    icon: <IoCameraOutline className='text-2xl' />,
                    cardname: "camera",
                    section: "managment"
                },
                {
                    id: "pass-1",
                    title: "Change Password",
                    icon: <LuKey className='text-2xl' />,
                    cardname: "password",
                    section: "managment",
                    onClick: ()=> handleShowModel("resetPassword" , "ChangePassword")
                }
            ]
        }
    ];

    return (

        <>
        <EditModel formName={formName} header={header} handleHideModel={handleHideModel} visible={visible} />
        <div id="setting-page" className='overflow-hidden min-h-screen bg-gray-50'>
            <Navbar title="Settings" text="Manage your account and preferences" />
            <div className="content flex flex-col p-4 md:p-8 max-w-7xl mx-auto">
                {/* عمل Map للأقسام الديناميكية */}
                {settingsData.map((section) => (
                    <div key={section.sectionTitle} id={`${section.sectionTitle.toLowerCase()}-section`} className={`mb-10 w-full`}>
                        <Header title={section.sectionTitle} />
                        
                        {/* استخدام Grid لضمان الـ Responsiveness */}
                        <div className={`grid ${section.sectionTitle === 'User' ? "md:grid-cols-1 mb-8" : "md:grid-cols-2 mt-4 gap-6 "}grid-cols-1 md:grid-cols-2 `}>
                            {section.cards.map((card) => (
                                <SettingCard 
                                    key={card.id}
                                    {...card} // تمرير كل الـ props مرة واحدة
                                />
                            ))}
                        </div>
                    </div>
                ))}

            </div>
        </div>
        </>

    );
}

export default Setting;