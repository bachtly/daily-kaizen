import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./PlanBlockSheet-72SyuODW.js";var r,i,a,o,s,c,l,u,d;function f(){return(f=e((()=>{t(),r=async()=>({ok:!0,data:null}),i={id:`b1`,text:`Standup`,starts:`09:00:00`,ends:`09:30:00`,weekday:1,on_date:null},a={title:`Screens/Plan block sheet`,component:n,parameters:{layout:`fullscreen`},args:{date:`2026-11-30`,onAdd:r,onEdit:r,onDelete:r,onSaved:()=>{},onClose:()=>{}}},o={name:`New block`},s={name:`Edit: only this day or every Monday`,args:{block:i}},c={name:`Empty text refused`,args:{initialText:``,initialError:`plan_text_empty`}},l={name:`End before start refused`,args:{initialText:`Deep work`,initialStart:`13:30`,initialEnd:`13:00`,initialError:`plan_end_not_after_start`}},u={args:{block:i,connection:`offline`}},d=[`New`,`Edit`,`EmptyTextRefused`,`EndBeforeStartRefused`,`Offline`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'New block'
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: 'Edit: only this day or every Monday',
  args: {
    block: standup
  }
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: 'Empty text refused',
  args: {
    initialText: '',
    initialError: 'plan_text_empty'
  }
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: 'End before start refused',
  args: {
    initialText: 'Deep work',
    initialStart: '13:30',
    initialEnd: '13:00',
    initialError: 'plan_end_not_after_start'
  }
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    block: standup,
    connection: 'offline'
  }
}`,...u.parameters?.docs?.source}}}})))()}f();export{s as Edit,c as EmptyTextRefused,l as EndBeforeStartRefused,o as New,u as Offline,d as __namedExportsOrder,a as default};