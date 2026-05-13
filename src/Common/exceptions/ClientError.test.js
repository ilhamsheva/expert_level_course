import { describe, expect, it } from "vitest";
import ClientError from "../ClientError.js";

describe('Client Error', () => {
    it('should throw error when directly use it', () => {
        expect(() => new ClientError('')).toThrowError('cannot instance abstract class');
    });
});