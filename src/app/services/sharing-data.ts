import { EventEmitter, Injectable } from '@angular/core';
import { User } from '../models/user';

@Injectable({
  providedIn: 'root',
})
export class SharingData {
  private   _newUserEventEmitter: EventEmitter<User> = new EventEmitter();

  private _idUserEventEmitter = new EventEmitter();
  
  private _selectUserEventEmitter = new EventEmitter();

  private _findUserByIdEventEmitter = new EventEmitter();

  private _errorsUserFormEventEmitter = new EventEmitter();

  private _pageUserEventEmitter = new EventEmitter();

  private _handlerLoginEventEminter = new EventEmitter();
  
  constructor(){}

  get newUserEventEmitter():EventEmitter<User>  {
    return this._newUserEventEmitter;
  }

  get idUserEventEmitter () : EventEmitter<number> {
    return this._idUserEventEmitter;
  }

  get findUserByIdEventEmitter() {
    return this._findUserByIdEventEmitter;
  }

  get selectUserEventEmitter() {
    return this._selectUserEventEmitter
  }

  get errorsUserFormEventEmitter(){
    return this._errorsUserFormEventEmitter
  }

  get pageUserEventEmitter(){
    return this._pageUserEventEmitter
  }

  get handlerLoginEventEminter(){
    return this._handlerLoginEventEminter
  }
 
}
