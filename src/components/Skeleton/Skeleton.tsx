import React from 'react'
import { SkeletonProps } from './SkeletonProps.types'

export const Skeleton = ({width = '100%', height = '100%',rounded = '4px', isLoading, children, isTableRow = false, rowLength = 1}:SkeletonProps) => {
    const array = Array.from({ length: rowLength }, (v, i) => i)

    if(isLoading){
    if(isTableRow) return (
        <tr>
            {array.map(item => (
                <td key={item}>
                <div className='animate-pulse w-full'>
                <div style={{width:width,height:height,borderRadius:rounded}} className="bg-slate-200"></div>
                </div>
                </td>
            ))}
        
        </tr>
    )
    return (
        <div className='animate-pulse w-full'>
            <label className='mb-1'></label>
            <div style={{width:width,height:height,borderRadius:rounded}} className="bg-slate-200"></div>
        </div>
    )
  }
  return (
    <>
    {children}
    </>
  )
}
