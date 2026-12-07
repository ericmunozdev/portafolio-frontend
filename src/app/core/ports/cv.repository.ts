import { Observable } from 'rxjs';
import type { iCV } from '@app/core/domain/cv.model';

export abstract class CVRepository {
  abstract getCV(): Observable<iCV>;
}
