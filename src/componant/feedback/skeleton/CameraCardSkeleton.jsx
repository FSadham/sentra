
import React from 'react';
import { Skeleton } from 'primereact/skeleton';

export default function CameraCardSkeleton() {
    return (
        <div className="card flex flex-wrap items-center gap-2">
            {Array.from({length:5}).map(( _ ,index)=>(
                <Skeleton width="370px" height="122px"></Skeleton>
            ))}
        </div>
    );
}
        