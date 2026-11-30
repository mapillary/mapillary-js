/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import {
    debounceTime,
    distinctUntilChanged,
    map,
    publishReplay,
    refCount,
    scan,
    startWith,
} from "rxjs/operators";

import {
    Observable,
    Subject,
} from "rxjs";

interface Loader {
    task: string;
    loading: boolean;
}

export class LoadingService {
    private _loaders$: Observable<{ [key: string]: boolean }>;
    private _loadersSubject$: Subject<any> = new Subject<any>();

    constructor() {
        this._loaders$ = this._loadersSubject$.pipe(
            scan(
                (loaders: { [key: string]: boolean }, loader: Loader): { [key: string]: boolean } => {
                    if (loader.task !== undefined) {
                        loaders[loader.task] = loader.loading;
                    }
                    return loaders;
                },
                {}),
            startWith({}),
            publishReplay(1),
            refCount());
    }

    public get loading$(): Observable<boolean> {
        return this._loaders$.pipe(
            map(
                (loaders: { [key: string]: boolean }): boolean => {
                    for (const key in loaders) {
                        if (!loaders.hasOwnProperty(key)) {
                            continue;
                        }

                        if (loaders[key]) {
                            return true;
                        }
                    }

                    return false;
                }),
            debounceTime(100),
            distinctUntilChanged());
    }

    public taskLoading$(task: string): Observable<boolean> {
        return this._loaders$.pipe(
            map(
                (loaders: { [key: string]: boolean }): boolean => {
                    return !!loaders[task];
                }),
            debounceTime(100),
            distinctUntilChanged());
    }

    public startLoading(task: string): void {
        this._loadersSubject$.next({ loading: true, task: task });
    }

    public stopLoading(task: string): void {
        this._loadersSubject$.next({ loading: false, task: task });
    }
}
